

import DetailCom from "../components/DetailCom";


const Detail = () => {

  return (
    <section>
      <div className="container">
        <div
          style={{
            display: `flex`,
            flexDirection: `row`,
            gap: `60px`,
            marginTop: `100px`,
          }}
        >
          <DetailCom />
          <div
            className=""
            style={{ display: `flex`, flexDirection: `column`, gap: `20px` }}
          >
            <h1>title</h1>
            <div style={{ height: `100px`, width: `300px` }}>
              <h4>description</h4>
              <h6 style={{ marginTop: `20px` }}>
                <b>BRAND:</b> brand
              </h6>
              <h6 style={{ marginTop: `20px` }}>
                {" "}
                <b>PRICE:</b> price
              </h6>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                style={{ padding: `5px 40px`, marginTop: `20px` }}
              >
                Buy
              </button>
            </div>
          </div>
        </div>
        <div
          style={{
            display: `flex`,
            flexDirection: `column`,
            gap: `20px`,
            marginBottom: `40px`,
          }}
        >
          <h1>Comments:</h1>
         
            <div
           
              style={{
                padding: `20px 10px`,
                backgroundColor: `lightBlue`,
                borderRadius: `8px`,
              }}
            >
              <div>
                <b>name</b>
                <p>date</p>
              </div>
              <div>
                <h5>comment</h5>
              </div>
            </div>
      
        </div>
      </div>
    </section>
  );
};

export default Detail;
