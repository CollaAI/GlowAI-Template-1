const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-yellow-600">404</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Página Não Encontrada</h1>
          <p className="text-gray-600">
            A página que você está procurando não existe ou foi movida.
          </p>
        </div>
        <div className="space-y-3">
          <a
            href="/"
            className="block w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors"
          >
            Voltar para Home
          </a>
          <a
            href="/user"
            className="block w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors"
          >
            Ir para Dashboard
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;