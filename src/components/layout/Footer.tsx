'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src="https://vibecaas.com/assets/VibeCaaSIcon_1754083072925-B9dmwIle.png"
              alt="VibeCaaS"
              className="h-8 w-auto"
            />
            <img
              src="https://www.neuralquantum.ai/assets/logo-with-text.png"
              alt="NeuralQuantum.ai"
              className="h-8 w-auto"
            />
          </div>
          <p className="text-sm text-gray-500 text-center">
            © 2026 VibeInvoice powered by{' '}
            <a
              href="https://vibecaas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              VibeCaaS.com
            </a>{' '}
            a division of{' '}
            <a
              href="https://neuralquantum.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              NeuralQuantum.ai LLC
            </a>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
