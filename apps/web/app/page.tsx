export default function Page() {
  return (
    <main className="space-y-6">
      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold">Bienvenue sur ERMESS</h2>
        <p className="text-gray-600">Plateforme complète inspirée de WeChat.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { href: '/accounts', title: 'Comptes Officiels', desc: 'Créer et gérer vos comptes.' },
          { href: '/messages', title: 'Messagerie', desc: 'Discuter en temps réel.' },
          { href: '/mini-apps', title: 'Mini-Programmes', desc: 'Catalogue & déploiement.' },
          { href: '/pay', title: 'ERMESS Pay', desc: 'Paiements et transactions.' },
          { href: '/analytics', title: 'Analytics', desc: 'Statistiques et campagnes.' },
        ].map((card) => (
          <a
            key={card.href}
            href={card.href}
            className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <h3 className="font-medium text-gray-900 group-hover:text-emerald-500">{card.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{card.desc}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
