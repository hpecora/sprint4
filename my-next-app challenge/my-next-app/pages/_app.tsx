import type { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";
import Footer from "../components/Footer";

const SITE = "Portal Auto";
const URL_SITE = "https://portal-auto-fiap.vercel.app";

/** Título e descrição de cada página (aparecem na aba do navegador, no Google e em compartilhamentos). */
const paginas: Record<string, { titulo: string; descricao: string }> = {
  "/": {
    titulo: `${SITE} | Serviços automotivos em um só lugar`,
    descricao:
      "Protótipo acadêmico FIAP + Porto Seguro: consulta de CEP com ViaCEP, agendamento de oficina, revisão do veículo, planos e dúvidas frequentes.",
  },
  "/consulta-cep": {
    titulo: `Consulta de CEP | ${SITE}`,
    descricao:
      "Digite um CEP e veja rua, bairro, cidade e UF na hora. Integração real com a API ViaCEP em um projeto acadêmico da FIAP.",
  },
  "/agendamento": {
    titulo: `Agendamento de oficina | ${SITE}`,
    descricao:
      "Simulação de agendamento de revisão em oficina, com validação de formulário e resumo das informações. Projeto acadêmico FIAP.",
  },
  "/revisao": {
    titulo: `Revisão do veículo | ${SITE}`,
    descricao:
      "Conheça os principais sistemas do carro e os cuidados de cada um em uma apresentação interativa. Projeto acadêmico FIAP.",
  },
  "/problema": {
    titulo: `Problemas no veículo | ${SITE}`,
    descricao:
      "Orientações educativas, organizadas por categoria, para entender sinais e possíveis problemas no seu carro. Projeto acadêmico FIAP.",
  },
  "/planos": {
    titulo: `Planos para carro, moto e caminhão | ${SITE}`,
    descricao:
      "Explore perfis de proteção para carro, moto e caminhão em uma página interativa. Protótipo acadêmico, sem contratação real.",
  },
  "/faqs": {
    titulo: `Dúvidas frequentes | ${SITE}`,
    descricao:
      "Perguntas frequentes sobre o Portal Auto, com busca e filtros por tema. Saiba o que é real e o que é demonstrativo no projeto.",
  },
  "/login": {
    titulo: `Entrar | ${SITE}`,
    descricao: "Fluxo demonstrativo de login com validação de campos. Não há autenticação real neste projeto acadêmico.",
  },
  "/registrar": {
    titulo: `Criar conta | ${SITE}`,
    descricao: "Fluxo demonstrativo de cadastro com validação de campos. Nenhum dado é armazenado neste projeto acadêmico.",
  },
};

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  const meta = paginas[pathname] ?? paginas["/"];

  return (
    <>
      <Head>
        <title>{meta.titulo}</title>
        <meta name="description" content={meta.descricao} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE} />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content={meta.titulo} />
        <meta property="og:description" content={meta.descricao} />
        <meta property="og:url" content={`${URL_SITE}${pathname === "/" ? "" : pathname}`} />
        <meta property="og:image" content={`${URL_SITE}/api/og`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Portal Auto: seu carro em dia, sua vida em movimento" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
