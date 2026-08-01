type IsloadingProps = {
  mensaje_carga: string;
};

const Isloading = ({ mensaje_carga }: IsloadingProps) => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
        <div className="spinner-border" role="status">
            <span className="visually-hidden">{mensaje_carga}</span>
        </div>
    </div>
  )
}

export default Isloading