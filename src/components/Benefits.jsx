function Benefits() {
    const benefits = [
        {
            title: "Sin registro",
            description: "Pide rápido sin crear cuenta ni descargar apps.",
            icon: "⚡",
        },
        {
            title: "Pago fácil",
            description: "Yape, Plin o efectivo al momento de recibir el pedido.",
            icon: "🟢",
        },
        {
            title: "Delivery nocturno",
            description: "Atención de viernes a domingo, de 7PM a 2AM.",
            icon: "🌙",
        },
        {
            title: "Pensadas para delivery",
            description: "Burgers armadas para llegar calientes y firmes.",
            icon: "🔥",
        },
    ]

    return (
        <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid gap-4 md:grid-cols-4">
                {benefits.map((benefit) => (
                    <article
                        key={benefit.title}
                        className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-yellow-400/40 hover:bg-white/[0.06]"
                    >
                        <div className="mb-4 text-4xl">
                            {benefit.icon}
                        </div>

                        <h3 className="text-xl font-black text-white">
                            {benefit.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                            {benefit.description}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Benefits