
function Inicio() {
    return (
      <>
        <section className="portada" id="inicio">
          <div className="contenido">
            <p className="etiqueta">
              PROTECCIÓN PARA CADA VIAJE
            </p>
  
            <h1>
              TU SEGURIDAD
              <br />
              ES NUESTRO
              <br />
              <span>CAMINO.</span>
            </h1>
  
            <p className="descripcion">
              Equípate para cada aventura.
              Encuentra accesorios de protección
              diseñados para acompañarte en el camino.
            </p>
  
            <a href="/productos" className="boton-principal">
              DESCUBRIR PRODUCTOS →
            </a>
          </div>
  
          <div className="imagen-portada">
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"
              alt="Motociclista equipado"
            />
            <p>RIDE SAFE. RIDE FREE.</p>
          </div>
        </section>
  
        <section className="productos" id="destacados">
          <p className="etiqueta">
            EQUÍPATE PARA EL CAMINO
          </p>
  
          <h2>PRODUCTOS DESTACADOS</h2>
  
          <div className="tarjetas">
  
            <div className="tarjeta">
              <img
                src="https://images.openai.com/static-rsc-4/4QlV-RuPw84R7p8FwXDxfp3kSm6q4Iw3w7ZzbJU-l2uGMoJ2r8DgCFrGfekS40bCV4faZ3avYY6QoUzlvHOvatXjxGQe0b0sH1FsW2ibs6Xik9wIpKlT-BLpUotInK_4i-xNOmY3jIhnZUv2l307O1ZoEXT6po6irJZIlfbol877SmhbZLVDJ0X20TdrYrxn?purpose=fullsize"
                alt="Casco para motociclista"
              />
              <h3>CASCOS</h3>
              <p>Protección y seguridad para cada recorrido.</p>
              <a href="/productos" className="boton-tarjeta">
                VER PRODUCTOS →
              </a>
            </div>
  
            <div className="tarjeta">
              <img
                src="https://images.openai.com/static-rsc-4/JgV8ZHjQwjhZOmbHpr7U5kgBdA3nxzmdkVdusfVak7kcICxyEcjLHUtqv5ogHD6kvACvAf4xgrZ5fzjE4TOrqItWHElZU5f1YjDNtaYekaKyaCUsUh19ArJx_X97pZe3LmSmKeFZ5tLXPAggf7t8Mu0zfiYsEJ6X8DHzHecs-34xd7b3EnYw41Mlt7AYOMWe?purpose=fullsize"
                alt="Chaqueta para motociclista"
              />
              <h3>CHAQUETAS</h3>
              <p>Comodidad y protección en cada aventura.</p>
              <a href="/productos" className="boton-tarjeta">
                VER PRODUCTOS →
              </a>
            </div>
  
            <div className="tarjeta">
              <img
                src="https://images.openai.com/static-rsc-4/hgnxlaMsEYTErKivBf3nIDNXwAusoBsdtOK5mjYywOLRtQwHbSbrEiF93AOUz9fL7Ec5uJbo8TILMrqu2P5ks5iL5L2Uj94uW_8Zaw1yZCVc_NlLupNwksDWnV0F9QJOPiJrSUPZPeB4JyAc16CIQBZC6eH8XqhiYNuD7F0BteE0MlgYj9AwFSWbnxy7KFSc?purpose=fullsize"
                alt="Protecciones para motociclista"
              />
              <h3>PROTECCIONES</h3>
              <p>Rodilleras, coderas y accesorios de seguridad.</p>
              <a href="/productos" className="boton-tarjeta">
                VER PRODUCTOS →
              </a>
            </div>
  
          </div>
        </section>
      </>
    );
  }
  
  export default Inicio;
  