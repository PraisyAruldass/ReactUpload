
import React from "react";

function Login(){
    return (  
       <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">

          <div className="card shadow-sm">
            <div className="card-body">

              <h4 className="text-center mb-4">Login</h4>

              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
                  placeholder="Enter username"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter password"
                />
              </div>

              <div className="d-grid">
                <button className="btn btn-primary">
                  Login
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>

    );
}

export default Login;