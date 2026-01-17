function App() {
  return (
    <div className="container">
      {/* En-tête de l'application */}
      <header style={{ padding: '2rem 0', marginBottom: '2rem', borderBottom: '2px solid var(--border-color)' }}>
        <h1 style={{ margin: 0, color: 'var(--primary-color)' }}>
          Système de Gestion des PFE
        </h1>
        <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)' }}>
          Plateforme de gestion des Projets de Fin d'Études
        </p>
      </header>

      {/* Exemple de cartes */}
      <div className="row">
        <div className="col-4">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Étudiants</h3>
              <p className="card-subtitle">Gérer les étudiants inscrits</p>
            </div>
            <div className="card-body">
              <p>Nombre total d'étudiants : <span className="font-bold text-primary">150</span></p>
              <button className="btn btn-primary">Voir tous les étudiants</button>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Projets</h3>
              <p className="card-subtitle">Gérer les PFE disponibles</p>
            </div>
            <div className="card-body">
              <p>Projets disponibles : <span className="font-bold text-success">45</span></p>
              <button className="btn btn-secondary">Voir tous les projets</button>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Encadrants</h3>
              <p className="card-subtitle">Gérer les professeurs encadrants</p>
            </div>
            <div className="card-body">
              <p>Encadrants actifs : <span className="font-bold text-warning">28</span></p>
              <button className="btn btn-outline">Voir tous les encadrants</button>
            </div>
          </div>
        </div>
      </div>

      {/* Exemple de formulaire */}
      <div className="card mt-4">
        <div className="card-header">
          <h3 className="card-title">Exemple de Formulaire</h3>
        </div>
        <div className="card-body">
          <form>
            <div className="row">
              <div className="col-6">
                <div className="form-group">
                  <label className="form-label required">Nom complet</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Entrez votre nom"
                  />
                </div>
              </div>
              <div className="col-6">
                <div className="form-group">
                  <label className="form-label required">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="exemple@email.com"
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label required">Type d'utilisateur</label>
              <select className="form-control">
                <option value="">Sélectionnez un type</option>
                <option value="etudiant">Étudiant</option>
                <option value="encadrant">Encadrant</option>
                <option value="admin">Administrateur</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                placeholder="Description optionnelle"
              ></textarea>
              <span className="form-help">Maximum 500 caractères</span>
            </div>

            <div className="form-check">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">J'accepte les conditions d'utilisation</label>
            </div>

            <div className="d-flex gap-3 mt-4">
              <button type="submit" className="btn btn-primary">
                Soumettre
              </button>
              <button type="button" className="btn btn-outline">
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Exemple de tableau */}
      <div className="card mt-4">
        <div className="card-header">
          <h3 className="card-title">Liste des PFE Récents</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Titre du Projet</th>
                <th>Étudiant</th>
                <th>Encadrant</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Application Mobile de Gestion</td>
                <td>Ahmed Bennani</td>
                <td>Dr. Alami</td>
                <td><span className="badge badge-success">Approuvé</span></td>
                <td>
                  <button className="btn btn-sm btn-primary">Détails</button>
                </td>
              </tr>
              <tr>
                <td>Système de Reconnaissance Faciale</td>
                <td>Fatima Zahra</td>
                <td>Dr. Idrissi</td>
                <td><span className="badge badge-warning">En Cours</span></td>
                <td>
                  <button className="btn btn-sm btn-primary">Détails</button>
                </td>
              </tr>
              <tr>
                <td>Plateforme E-Learning</td>
                <td>Youssef Mahmoud</td>
                <td>Dr. Tazi</td>
                <td><span className="badge badge-info">En Révision</span></td>
                <td>
                  <button className="btn btn-sm btn-primary">Détails</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Exemples d'alertes */}
      <div className="mt-4">
        <div className="alert alert-success">
          ✓ Votre projet a été soumis avec succès !
        </div>
        <div className="alert alert-warning">
          ⚠ Attention : La date limite de soumission approche.
        </div>
        <div className="alert alert-info">
          ℹ Nouvelle fonctionnalité : Vous pouvez maintenant télécharger des documents PDF.
        </div>
      </div>
    </div>
  );
}

export default App;
