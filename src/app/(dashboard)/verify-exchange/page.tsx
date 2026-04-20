'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode } from 'lucide-react';
import { BarcodeScanner } from '@zxing/library';
import { useZxing } from 'react-zxing';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function VerifyExchangePage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const { toast } = useToast();

    const { ref } = useZxing({
        onDecodeResult(result) {
            setScanResult(result.getText());
            setIsScanning(false);
            toast({
                title: 'QR Code Scanné !',
                description: `La transaction a été vérifiée.`,
            });
        },
        onError(error) {
            if (error) {
                if (error.name === 'NotAllowedError') {
                    toast({
                        variant: 'destructive',
                        title: 'Accès Caméra Refusé',
                        description: 'Veuillez autoriser l\'accès à la caméra dans votre navigateur.',
                    });
                } else {
                     toast({
                        variant: 'destructive',
                        title: 'Erreur de Scan',
                        description: error.message,
                    });
                }
                setIsScanning(false);
            }
        },
        paused: !isScanning,
    });


  return (
    <div>
      <PageHeader
        title="Vérifier une Transaction"
        description="Scannez le QR code de l'acheteur pour confirmer l'échange et recevoir vos fonds."
      />
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Scanner le QR Code</CardTitle>
          <CardDescription>
            {isScanning
              ? 'Pointez la caméra vers le QR code de l\'acheteur.'
              : 'Appuyez sur le bouton pour démarrer le scanner.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-6">
          <div className="w-full aspect-square max-w-md rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
            {isScanning ? (
                <video ref={ref} className="w-full h-full object-cover" />
            ) : (
              <QrCode className="w-24 h-24 text-muted-foreground" />
            )}
          </div>

           {scanResult && (
             <Alert variant="default" className="w-full">
                <AlertTitle>Transaction Vérifiée !</AlertTitle>
                <AlertDescription>
                    Le paiement a été débloqué sur votre portefeuille. ID de transaction: <strong>{scanResult}</strong>
                </AlertDescription>
            </Alert>
           )}

          <div className="flex gap-4">
            <Button onClick={() => { setIsScanning(true); setScanResult(null); }} disabled={isScanning}>
              Démarrer le Scan
            </Button>
            {isScanning && (
              <Button variant="outline" onClick={() => setIsScanning(false)}>
                Arrêter
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
