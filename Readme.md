# Initialisation du projet

Sur son ordinateur local, se placer dans le dossier de son choix puis effectuer :

``` git clone git@github.com:O-clock-Barcelone/greenroots-cda.git ```

Une fois le projet téléchargé sur votre ordinateur se placer dans le dossier greenroots-cda en faisant :
``` cd greenroots-cda ```

Puis créer les différents fichiers .env en utilisant les .env.example.

``` cp ./.env.docker.example ./.env.docker ```

```cp ./api/.env.example ./api/.env```

Il faut ensuite installer tous le projet à l'aide de la commande make :
``` make build ``` => permet de lancer la procédure d'installation des containers docker.

Lorsque l'installation est terminé votre serveur api sera visible sur `localhost:3000` et :
-  pour voir votre frontend lancer la commande `make front-watch` ce qui permettra de lancer le live serveur front sur l'url `localhost:5174`
-  pour voir votre admin lancer la commande `make admin-watch` ce qui permettra de lancer le live serveur front sur l'url `localhost:5175`


# Déploiement du projet

[Procédure de déploiement](Deploy_process.md)


# Liste des commandes make disponible

### Pour démarrer le projet la première fois :

``` make build ``` => permet de lancer la procédure d'installation des containers docker.

### Lorsque le projet a déjà été initialisé :

``` make up ``` => permet de démarrer tous les containers

### Pour stopper le projet :

``` make down ``` => permet de stopper les containers

### Pour redémmarrer les containers :
``` make restart ``` => permet de redémmarrer tous les containers

### Affichage des logs :
``` make logs ``` => permet de voir les logs de tous les containers
``` make logs LOGS=value ``` => permet de voir les logs d'un seul container en remplacant `value` par `front`, `api`, `db` et `admin`. (ex: `LOGS=front`)

### Se connecter aux différents container :
``` make api-shell ``` => permet de se connecter dans le container de l'API
``` make db-shell ``` => permet de se connecter dans le container de la base de donnée
``` make front-shell ``` => permet de se connecter dans le container de front
``` make admin-shell ``` => permet de se connecter dans le container admin

### Lancement de serveur watch pour le front :
``` make front-watch ``` => permet de lancer le watch serveur pour le front afin de faciliter le développement

### Lancement du build pour le front :
``` make front-build ``` => permet de lancer le build des fichiers front pour la production

### Nettoyage des containers docker :
``` make clean ``` => permet de nettoyer les containers docker (notamment suppression des container orphelins).

### Lancement du serveur watch pour l'admin :
``` make admin-watch ``` => permet de lancer le watch serveur pour l'admin afin de faciliter le développement

### Lancement du build pour l'admin :
``` make admin-build ``` => permet de lancer le build des fichiers admin pour la production
