export function HowToUse() {
  const steps = [
    {
      num: '01',
      title: 'Acesse o site do Google Flow',
      text: 'Acesse o site do Google Flow e faça o login com sua conta Google®.',
    },
    {
      num: '02',
      title: 'Desativando o modo agente',
      text: 'Após entrar no Google Flow clique em novo projeto, depois feche o painel lateral na direita e desative o modo agente do Flow.',
    },
    {
      num: '03',
      title: 'Preparando o Google Flow',
      text: 'Agora vamos deixar tudo pronto para gerar as imagens. Selecione a proporção deseja da sua foto, em seguida o modelo Nano Banana Pro e a quantidade de 4x imagens por vez.',
    },
    {
      num: '04',
      title: 'Gerando as imagens profissionais',
      text: 'Agora com o Google Flow pronto é só copiar e colar os prompts que deseja utilizar junto com as imagens de referência, se for usar. Gere quantas vezes quiser até a imagem ficar perfeita do jeito que você quiser.',
    },
  ];

  return (
    <section
      id="como-usar"
      className="scroll-mt-20 border-t border-line bg-raised py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[0.75rem] uppercase tracking-[0.16em] text-blue-soft">
              Fluxo rápido
            </span>
            <h2 className="display-3 mt-4 max-w-[min(18ch,100%)] text-fg">
              Como usar no Google Flow
            </h2>
            <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-fg-muted">
              Os prompts foram escritos para preservar textura de pele, luz natural e
              fidelidade às referências enviadas.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <ol>
              {steps.map((step) => (
                <li
                  key={step.num}
                  className="flex items-baseline gap-5 border-t border-line py-5"
                >
                  <span aria-hidden="true" className="marker shrink-0 text-blue-soft">
                    {step.num}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="display-4 text-fg">{step.title}</h3>
                    <p className="max-w-[min(62ch,100%)] text-[0.9375rem] leading-relaxed text-fg-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
