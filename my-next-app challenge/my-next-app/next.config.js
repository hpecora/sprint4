/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A consulta de CEP ficava em /guincho; mantém os links antigos funcionando.
  async redirects() {
    return [
      { source: "/guincho", destination: "/consulta-cep", permanent: true },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};
