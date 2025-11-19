# Procédure de déploiement

Démarrer la VM Kourou depuis cette url : https://kourou.oclock.io/ressources/vm-cloud/

Une fois cette dernière démarré, dans une terminal se connecter en ssh à la VM (par ex: `ssh student@kevinbouris-server.eddi.cloud`)

Lorsque vous êtes dans la VM vérifier que vous disposer bien de clé ssh pour communiquer avec github :
Pour cela vous pouvez vérifier que vous avez bien un fichier id_ed dans le dossier .ssh => effectuer cette commande `ls -l ~/.ssh/` vous devrier voir quelque chose qui ressemble a ceci :

```bash
-rwx------ 1 student student 62616 Nov 19 09:32 authorized_keys
-rwx------ 1 student student   419 Sep 16 13:05 id_ed25519
-rwx------ 1 student student   107 Sep 16 13:05 id_ed25519.pub
-rwx------ 1 student student   419 Nov 18 10:50 id_ed25519_greenroots
-rwx------ 1 student student   107 Nov 18 10:50 id_ed25519_greenroots.pub
-rwx------ 1 student student   978 Sep 16 13:28 known_hosts
-rwx------ 1 student student   142 Sep 16 13:28 known_hosts.old
 ```

 ici j'ai recrée des clés pour le projet, si cela s'avère nécessaire pour vous suivi la procédure ici: https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent

 Une fois vos clé créer effectuer ces commandes :
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519_greenroots
```

⚠️ **ces deux dernières commandes seront à refaire systématiquement après votre connexion**

Ensuite il existe deux cas de figure :
- Premier déploiement :
  - effectué un git clone : `git@github.com:O-clock-Barcelone/greenroots-cda.git`
  - une fois cloné effectué: `cd greenroots-cda'
  - effectué une copie du .env.docker comme ceci : `cp ./.env.docker.example ./.env.docker.prod`
  - une fois le fichier d'environnement copié faite ceci : `sudo nano .env.docker.prod` puis remplacer la variable d'environnement `VITE_API_BASE_URL` par l'url de votre prod(par ex: `VITE_API_BASE_URL='http://kevinbouris-server.eddi.cloud'`), penser aussi a la variable `DATABASE_URL` a remplacer le localhost par le nom du service docker, ici `db`
  - puis `make build-prod`
  - Il faudra aussi installer nginx avec son fichier de configuration voici les étapes:
    - `sudo apt update`
    - installer nginx: `sudo apt install nginx -y`
    - Vérifier que nginx est en route: `sudo systemctl status nginx`
    - Si ce n'est pas le cas: `sudo systemctl start nginx`
    - Créer le fichier de configuration pour greenroots: `sudo nano /etc/nginx/sites-available/greenroots`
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

    # Admin
    location /admin {
        proxy_pass http://admin;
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
⚠️ **Pensez à modifier dans le fichier de config ci-dessus le server name par le votre**

- Puis faire cette commande pour recharger nginx : `sudo systemctl reload nginx`
- Pour terminer depuis le dossier du projet lancer : `make build-prod`
    cette commande va s'occuper d'effectuer un docker compose down puis le build, effectuer les migrations de la BDD et effectuer le seedings.

A ce stade si vous n'avez rencontrer aucun problème votre site devrait etre visible sur l'url de votre VM 🎉

- Deuxième cas de figure, vous avez déjà déployer votre projet :
  - effectuer un `git pull` pour mettre à jour votre projet avec la branche main distante
  - effectuer un `make build-prod`
  - Vérifier que tout fonctionne correctement sur l'url de votre VM

🎉🎉🎉🎉 Bravo à vous si vous avez réussi tout cela sans emcombre 🎉🎉🎉🎉




