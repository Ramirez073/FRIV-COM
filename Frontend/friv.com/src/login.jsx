function Login() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card p-4 shadow">
            <h3 className="text-center mb-4">Salón de Juegos</h3>

            <form>
              <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="ejemplo@correo.com" 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Tu contraseña" 
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Ingresar
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
