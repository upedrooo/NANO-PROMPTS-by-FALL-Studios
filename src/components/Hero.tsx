import { motion } from 'motion/react';

const HERO_ITEMS = [
  {
    code: '01',
    title: 'Foto do resultado',
    description: 'Resultado da foto gerada para avaliar luz, textura, fidelidade e enquadramento.',
  },
  {
    code: '02',
    title: 'Imagens de referência',
    description: 'Fotos de referência que serão base para a foto final.',
  },
  {
    code: '03',
    title: 'Prompt Avançado',
    description: 'Prompt completo usando engenharia de prompt e linguagem XML pronto para copiar e colar direto no Google Flow com Nano Banana.',
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(54%_100%_at_26%_0%,rgba(23,107,255,0.16)_0%,transparent_74%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 pt-12 pb-10 sm:px-8 md:pt-16 md:pb-14 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <span className="eyebrow block text-fg-faint">
              GOOGLE FLOW · NANO BANANA
            </span>
            <h1 className="display-2 mt-5 max-w-[min(26ch,100%)] text-balance text-fg">
              Crie fotografias realistas com IA SEM gastar UM CENTAVO
            </h1>
            <div className="mt-5 flex max-w-[min(58ch,100%)] flex-col gap-3">
              <p className="body-lg text-fg/90">
                Tenha acesso aos prompts mais avançados para gerar fotos
                profissionais 100% grátis.
              </p>
              <p className="body-lg text-fg-muted">
                Selecione a categoria, compare o resultado final com as imagens de
                referência e copie o prompt pronto em um único clique.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:col-start-9"
          >
            <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-fg-faint">
                Estrutura de cada item
              </span>
              <ol className="mt-4">
                {HERO_ITEMS.map((item) => (
                  <li
                    key={item.code}
                    className="flex items-baseline gap-4 border-t border-line py-3.5"
                  >
                    <span aria-hidden="true" className="marker shrink-0 text-fg-faint">
                      {item.code}
                    </span>
                    <div>
                      <span className="font-mono text-[0.875rem] font-medium text-blue-soft">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] leading-snug text-fg-muted">
                        {item.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
