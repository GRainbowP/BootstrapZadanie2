import jablko from './assets/jablko.png'
import reklama from './assets/reklama.png'  

function Offer() {
    return (
        <div className="container py-4">
            <div className="row mb-4">
            <div className="col-md-8 col-12 mb-3 mb-md-0">
                <a href="/reklama">
                <img src={reklama} alt="Reklama" className="img-fluid w-50 h-50" />
                </a>
            </div>
            <div className="col-md-4 col-12 d-flex justify-content-center align-items-center">
                <img src={jablko} alt="Promowany produkt" className='img-fluid w-50 h-50' />
            </div>
            </div>
            <div className="row">
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img-top" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img-top" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img-top" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img-top" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img-top" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-4">
                <div className="card">
                <img src={jablko} className="card-img" alt="Jabłko" />
                <div className="card-body">
                    <h5 className="card-title">Jabłko</h5>
                    <p className="card-text">Dobre, fajne, zdrowe</p>
                </div>
                </div>
            </div>
            </div>
      </div>
    )
}

export default Offer;