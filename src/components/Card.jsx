



const Card = ({item}) => {
 
    

  // if (isLoading) {
  //   return (
  //     <div className="card" aria-hidden="true" >
  //       <img src="..." className="card-img-top " alt="..." />
  //       <div className="card-body">
  //         <h5 className="card-title placeholder-glow">
  //           <span className="placeholder col-6"></span>
  //         </h5>
  //         <p className="card-text placeholder-glow">
  //           <span className="placeholder col-7"></span>
  //           <span className="placeholder col-4"></span>
  //           <span className="placeholder col-4"></span>
  //           <span className="placeholder col-6"></span>
  //           <span className="placeholder col-8"></span>
  //         </p>
  //         <a
  //           className="btn btn-primary disabled placeholder col-6"
  //           aria-disabled="true"
  //         ></a>
  //       </div>
  //     </div>
  //   );
  // }


  return (
    <div
      className="card"
      style={{
        width: "18rem",
        maxHeight: `600px`,
        marginTop: `30px`,
      }}
     
    >
      <img src="..." className="card-img-top height:`70px`" />
      <div
        className="card-body"
        style={{
          display: `flex`,
          flexDirection: `column`,
          justifyContent: `space-between`,
        }}
      >
        <div style={{ display: `flex`, flexDirection: `column` }}>
          <h5 className="card-title" style={{}}>
            {item.title}{" "}
          </h5>
          <h6 className="card-text">
            <b>Views: </b>
            {item.views}
          </h6>
        </div>
      </div>
    </div>
  );
};

export default Card;
