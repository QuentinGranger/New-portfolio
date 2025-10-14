# Configuration EmailJS pour le formulaire de contact

## 📧 Étapes de configuration

### 1. Créer un compte EmailJS
- Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
- Créez un compte gratuit (100 emails/mois)

### 2. Configurer un service email
- Dans le dashboard, allez dans "Email Services"
- Cliquez "Add New Service"
- Choisissez votre provider (Gmail recommandé)
- Suivez les instructions de connexion
- Notez votre **Service ID**

### 3. Créer un template d'email
- Allez dans "Email Templates"
- Cliquez "Create New Template"
- Configurez le template comme suit :

**Sujet :**
```
Nouveau message depuis le portfolio - {{subject}}
```

**Corps du message :**
```
Nouveau message reçu depuis votre portfolio !

Nom: {{from_name}}
Email: {{from_email}}
Sujet: {{subject}}

Message:
{{message}}

---
Envoyé depuis votre portfolio arcade
```

- Sauvegardez et notez votre **Template ID**

### 4. Récupérer la clé publique
- Allez dans "Account" > "General"
- Copiez votre **Public Key** (User ID)

### 5. Configurer le projet
- Ouvrez le fichier `src/config/emailjs.js`
- Remplacez les valeurs par vos vraies clés :

```javascript
export const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_xxxxxxx',     // Votre Service ID
    TEMPLATE_ID: 'template_xxxxxxx',   // Votre Template ID
    PUBLIC_KEY: 'xxxxxxxxxxxxxxx'     // Votre Public Key
};
```

### 6. Tester le formulaire
- Redémarrez votre serveur de développement
- Testez le formulaire de contact
- Vérifiez que vous recevez bien l'email

## 🔧 Variables disponibles dans le template

- `{{from_name}}` - Nom de l'expéditeur
- `{{from_email}}` - Email de l'expéditeur  
- `{{subject}}` - Sujet du message
- `{{message}}` - Contenu du message
- `{{to_email}}` - Votre email (da.quentin.savigny@gmail.com)

## 🎯 Messages d'état

- **TRANSMISSION REUSSIE** - Email envoyé avec succès
- **ERREUR DE TRANSMISSION** - Erreur lors de l'envoi
- **TRANSMISSION...** - Envoi en cours

## 🔊 Sons arcade

- **Focus** - 600Hz
- **Typing** - 800Hz  
- **Submit** - 1000Hz
- **Success** - 1200Hz
- **Error** - 400Hz

## 🚨 Sécurité

- Les clés EmailJS sont publiques (côté client)
- Configurez les restrictions de domaine dans EmailJS
- Limitez les envois pour éviter le spam
- Activez le captcha si nécessaire
