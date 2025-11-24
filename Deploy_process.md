# Procédure de déploiement

Démarrez la VM Kourou depuis cette url : https://kourou.oclock.io/ressources/vm-cloud/

Une fois cette dernière démarrée, dans un terminal, connectez-vous en SSH à la VM (par exemple : `ssh student@kevinbouris-server.eddi.cloud`).

Lorsque vous êtes dans la VM vérifiez que vous disposez bien d'une clé ssh pour communiquer avec Github :
Pour cela, vérifiez que vous avez un fichier `id_ed***` dans le dossier `.ssh` => exécutez cette commande `ls -l ~/.ssh/` vous devriez voir quelque chose qui ressemble à ceci :

```bash
-rwx------ 1 student student 62616 Nov 19 09:32 authorized_keys
-rwx------ 1 student student   419 Sep 16 13:05 id_ed25519
-rwx------ 1 student student   107 Sep 16 13:05 id_ed25519.pub
-rwx------ 1 student student   419 Nov 18 10:50 id_ed25519_greenroots
-rwx------ 1 student student   107 Nov 18 10:50 id_ed25519_greenroots.pub
-rwx------ 1 student student   978 Sep 16 13:28 known_hosts
-rwx------ 1 student student   142 Sep 16 13:28 known_hosts.old
 ```

 J'ai recrée des clés pour le projet. Si cela s'avère nécessaire pour vous, suivez la procédure ici: https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent

 Une fois vos clés créées, exécutez ces commandes :
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519_greenroots
```

⚠️ **ces deux dernières commandes devront être refaites systématiquement après chaque connexion**

Ensuite il existe deux cas de figure :
- Premier déploiement :
  - Effectuez un git clone : `git@github.com:O-clock-Barcelone/greenroots-cda.git`
  - Une fois cloné faites : `cd greenroots-cda`
  - Copiez le fichier `.env.docker.example` : `cp ./.env.docker.example ./.env.docker.prod`
  - Éditez le fichier `.env.docker.prod` : `sudo nano .env.docker.prod` puis remplacez la variable d'environnement `VITE_API_BASE_URL` par l'url de votre prod (par ex: `VITE_API_BASE_URL='http://kevinbouris-server.eddi.cloud'`), pensez aussi à la variable `DATABASE_URL` à remplacer le localhost par le nom du service docker, ici `db`
  - Il faudra aussi installer nginx avec son fichier de configuration. Voici les étapes:
    - `sudo apt update`
    - installer nginx : `sudo apt install nginx -y`
    - Vérifiez que nginx fonctionne : `sudo systemctl status nginx`
    - Si ce n'est pas le cas: `sudo systemctl start nginx`
    - Créez le fichier de configuration pour greenroots: `sudo nano /etc/nginx/sites-available/greenroots`
    - et mettre cette configuration à l'intérieur :
```bash
upstream api {
    server localhost:3000;
}

upstream front {
    server localhost:5174;
}

upstream admin {
    server localhost:5175;
}

server {
    listen 80;
    server_name kevinbouris-server.eddi.cloud www.kevinbouris-server.eddi.cloud;

     # Uploads servis par l'API Node (comme en local)
    location /uploads/ {
        proxy_pass http://api/uploads/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Frontend (racine)
    location / {
        proxy_pass http://front;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api {
        proxy_pass http://api;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location = /admin {
        return 301 /admin/;
    }


    # Admin
    location /admin/ {
        proxy_pass http://admin/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
⚠️ **Pensez à modifier dans le fichier de config ci-dessus le `server_name` par le votre**

- Créer un lien symbolique vers la configuration : `sudo ln -s /etc/nginx/sites-available/greenroots /etc/nginx/sites-enabled/greenroots`
- Rechargez Nginx : `sudo systemctl reload nginx`
- Pour terminer depuis le dossier du projet, lancez : `make build-prod`
    cette commande s'occupe de faire un `docker compose down` puis le build, effectuer les migrations de la BDD et le seedings.

A ce stade si vous n'avez rencontré aucun problème, votre site devrait etre visible sur l'url de votre VM 🎉

- Deuxième cas de figure, vous avez déjà déployer votre projet :
  - Se placer dans `cd greenroots-cda`
  - Effectuer un `git pull` pour mettre à jour votre projet avec la branche main distante
  - Exécutez : `make build-prod`
  - Vérifiez que tout fonctionne correctement sur l'url de votre VM

# IMPORTATION DES IMAGES
Sur votre machine hôte placer vous a la racine du projet.
Effectuez cette commande en remplacant après le @ par l'url de votre vm distante :
`rsync -avz ./api/uploads student@kevinbouris-server.eddi.cloud:/home/student/greenroots-cda/api/`

Cela copiera vos images depuis votre hote jusque dans le dossier upload de la vm distante

🎉🎉🎉🎉 Bravo à vous si vous avez réussi tout cela sans emcombre 🎉🎉🎉🎉




