import React, { useState, useRef } from 'react';
import { Camera, Upload, UtensilsCrossed, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import imageCompression from 'browser-image-compression';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

// Define types for the expected API response
interface FoodItem {
  name: string;
  quantidade: string;
  calorias: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface TotalNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface AnalysisOutput {
  status: string;
  food: FoodItem[];
  total: TotalNutrients;
}

interface ApiResponse {
  output: AnalysisOutput;
}

export function NutritionalAnalyzer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setImagePreviewUrl(URL.createObjectURL(file));
      setAnalysisResult(null); // Clear previous results
    }
  };

  const handleAnalyzeMeal = async () => {
    if (!selectedFile) {
      toast({
        title: 'Nenhuma imagem selecionada',
        description: 'Por favor, selecione uma imagem para analisar.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    let fileToUpload = selectedFile;

    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: 'image/jpeg',
    };

    try {
      const compressedFile = await imageCompression(selectedFile, options);
      console.log('Original file size:', selectedFile.size / 1024 / 1024, 'MB');
      console.log('Compressed file size:', compressedFile.size / 1024 / 1024, 'MB');
      fileToUpload = compressedFile;
      toast({
        title: 'Imagem comprimida',
        description: `Tamanho reduzido de ${(selectedFile.size / (1024 * 1024)).toFixed(2)}MB para ${(compressedFile.size / (1024 * 1024)).toFixed(2)}MB.`,
      });
    } catch (error) {
      console.error('Erro ao comprimir imagem:', error);
      toast({
        title: 'Erro na compressão da imagem',
        description: 'Não foi possível comprimir a imagem. Tentando enviar o arquivo original.',
        variant: 'destructive',
      });
    }

    const formData = new FormData();
    formData.append('refeicao', fileToUpload);

    try {
      const response = await fetch('https://n8n.asimplekreative.com.br/webhook/refeicao', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse[] = await response.json();
      if (result && result[0] && result[0].output) {
        setAnalysisResult(result[0].output);
        toast({
          title: 'Análise concluída!',
          description: 'Sua refeição foi analisada com sucesso.',
        });
      } else {
        throw new Error('Formato de resposta inesperado.');
      }
    } catch (error) {
      console.error('Erro ao analisar refeição:', error);
      toast({
        title: 'Erro na análise',
        description: 'Não foi possível analisar a refeição. Tente novamente.',
        variant: 'destructive',
      });
      setAnalysisResult({ status: 'error', food: [], total: { calories: 0, protein: 0, carbs: 0, fat: 0 } });
    } finally {
      setIsLoading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="bg-white py-20 md:py-24 text-center text-text-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4">Analisador Nutricional</h2>
        <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
          Envie ou capture uma foto da sua refeição para análise instantânea
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mx-auto">
          {/* Left Panel: Send Image */}
          <Card className="p-6 shadow-lg border-2 border-light-green/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-left">Enviar Imagem</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-6">
              <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500 bg-gray-50 overflow-hidden">
                {imagePreviewUrl ? (
                  <img src={imagePreviewUrl} alt="Meal preview" className="object-cover w-full h-full" />
                ) : (
                  <>
                    <UtensilsCrossed className="h-16 w-16 mb-4 text-gray-400" />
                    <p className="text-lg">Nenhuma imagem selecionada</p>
                  </>
                )}
                <input
                  type="file"
                  className="hidden"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                />
              </div>
              <div className="flex space-x-4 w-full justify-center">
                <Button
                  className="bg-light-green text-dark-green hover:bg-light-green/80 px-6 py-3 rounded-full flex items-center space-x-2"
                  onClick={triggerFileInput}
                >
                  <Camera className="h-5 w-5" />
                  <span>Fotografar</span>
                </Button>
                <Button
                  variant="outline"
                  className="border-light-green text-light-green hover:bg-light-green/10 px-6 py-3 rounded-full flex items-center space-x-2"
                  onClick={triggerFileInput}
                >
                  <Upload className="h-5 w-5" />
                  <span>Galeria</span>
                </Button>
              </div>
              <Button
                className="w-full bg-bluish-green text-white hover:bg-bluish-green/80 px-6 py-3 rounded-full text-lg"
                onClick={handleAnalyzeMeal}
                disabled={isLoading || !selectedFile}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : null}
                Analisar Refeição
              </Button>
            </CardContent>
          </Card>

          {/* Right Panel: Receive Analysis */}
          <Card className="p-6 shadow-lg border-2 border-bluish-green/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-left">Resultados da Análise</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] text-gray-500">
              {isLoading && (
                <div className="flex flex-col items-center">
                  <Loader2 className="h-10 w-10 animate-spin text-bluish-green mb-4" />
                  <p className="text-lg text-bluish-green">Analisando sua refeição...</p>
                </div>
              )}
              {!isLoading && analysisResult && (
                <div className="w-full text-left text-text-dark">
                  {analysisResult.status === 'error' ? (
                    <p className="text-red-500 text-lg">Não foi possível obter os resultados da análise.</p>
                  ) : (
                    <>
                      {analysisResult.total && ( // Conditional rendering for total nutrients
                        <>
                          <h3 className="text-xl font-bold mb-4">Resumo Nutricional Total:</h3>
                          <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex flex-col">
                              <span className="text-sm text-gray-600">Calorias</span>
                              <span className="text-lg font-semibold text-bluish-green">{analysisResult.total.calories.toFixed(0)} kcal</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-gray-600">Proteína</span>
                              <span className="text-lg font-semibold text-bluish-green">{analysisResult.total.protein.toFixed(1)}g</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-gray-600">Carboidratos</span>
                              <span className="text-lg font-semibold text-bluish-green">{analysisResult.total.carbs.toFixed(1)}g</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-gray-600">Gordura</span>
                              <span className="text-lg font-semibold text-bluish-green">{analysisResult.total.fat.toFixed(1)}g</span>
                            </div>
                          </div>
                        </>
                      )}

                      {analysisResult.food && analysisResult.food.length > 0 && ( // Conditional rendering for food details
                        <>
                          <h3 className="text-xl font-bold mb-4">Detalhes dos Alimentos:</h3>
                          <div className="overflow-x-auto">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="w-[150px]">Alimento</TableHead>
                                  <TableHead>Quantidade</TableHead>
                                  <TableHead>Calorias</TableHead>
                                  <TableHead>Proteína</TableHead>
                                  <TableHead>Carbs</TableHead>
                                  <TableHead>Gordura</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {analysisResult.food.map((item, index) => (
                                  <TableRow key={index}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>{item.quantidade}</TableCell>
                                    <TableCell>{item.calorias.toFixed(0)}</TableCell>
                                    <TableCell>{item.protein.toFixed(1)}g</TableCell>
                                    <TableCell>{item.carbs.toFixed(1)}g</TableCell>
                                    <TableCell>{item.fat.toFixed(1)}g</TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                          <p className="text-sm text-gray-600 mt-4">
                            *Estes são valores estimados e podem variar.
                          </p>
                        </>
                      )}

                      {/* Message if no nutritional data is available */}
                      {!analysisResult.total && (!analysisResult.food || analysisResult.food.length === 0) && (
                        <p className="text-lg">Nenhum dado nutricional disponível para esta refeição.</p>
                      )}
                    </>
                  )}
                </div>
              )}
              {!isLoading && !analysisResult && (
                <p className="text-lg">
                  Selecione uma imagem e clique em "Analisar Refeição" para ver os resultados
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
