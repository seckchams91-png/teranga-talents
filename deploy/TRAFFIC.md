# Fréquentation quotidienne

Le tableau est accessible aux comptes administrateurs sur `/admin/statistiques`, depuis le menu Statistiques ou les onglets d’administration.

Il affiche les sessions de navigateur et pages vues du jour, les périodes 7/30/90 jours, un graphique, un tableau et un export CSV. Il s’actualise chaque minute. Fuseau : Africa/Dakar.

La collecte est limitée aux domaines ttalent.pro et www.ttalent.pro. Une session aléatoire est conservée dans sessionStorage, renouvelée à la date UTC (identique à Dakar). Les chargements identiques immédiats sont dédupliqués. Une nouvelle journée, un autre navigateur ou appareil peut compter une nouvelle visite : ce ne sont pas des personnes uniques. Les bloqueurs, robots, JavaScript désactivé et interruptions réseau influencent les chiffres. Les événements ne doivent pas servir de comptabilité financière.

Les pages privées/admin et les paramètres de liens sont exclus ; les profils/offres sont ramenés à des chemins génériques. Aucun nom, e-mail ni IP n’est enregistré dans ops.site_visits. Les réglages DNT et GPC désactivent la collecte. Cela ne décrit pas les journaux techniques du serveur web.

La lecture est protégée côté PostgreSQL par vérification du rôle admin. Aucun accès direct à la table n’est accordé aux visiteurs ou comptes connectés. Seuls les RPC dédiés sont exposés. La collecte ne bloque pas la navigation en cas d’échec.

La migration `20260912000022_site_traffic.sql` et la purge quotidienne (crontab ubuntu, 03:25 heure du serveur) ont été activées sur le VPS. `supabase/tests/site_traffic.sql` vérifie comptage, droits et séries quotidiennes dans une transaction annulée : aucun chiffre de test n’est conservé.

Le comptage des visites réelles commence une fois le front mis à jour sur l’hébergement OVH. Aucun historique antérieur n’est inventé. Les aperçus QA du tableau utilisent uniquement des réponses simulées dans le navigateur de test.
