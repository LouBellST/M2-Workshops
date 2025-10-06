# Tâches à réaliser

## 3. Update workshop

* **T1_1** : Créer une page `/workshop/edit/:name` permettant de modifier le nom et/ou la description d’un workshop.
* **T1_2** : Implémenter la fonction `updateWorkshop` dans `inMemoryWorkshop.js`.
* **T1_3** : Implémenter `app.post('/update-workshop', ...)` dans `index.js` en appelant la fonction créée plus tôt.
* **T1_4** : Rajouter un bouton pour chaque workshop dans la liste des workshops qui redirige vers la page `/workshop/edit/:name`.

## 4. Remove workshop

* **T2_1** : Ajouter un bouton **delete** à côté de chaque workshop.
* **T2_2** : Implémenter la fonction `removeWorkshopByName` dans `inMemoryWorkshop.js`.
* **T2_3** : Implémenter `app.delete('/remove-workshop', ...)` dans `index.js` en appelant la fonction créée plus tôt.
