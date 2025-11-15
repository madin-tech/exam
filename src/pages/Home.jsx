import Card from "../components/Card";
import Carouselcom from "../components/Carouselcom";
import useFetch from "../hooks/useFetch";

const Home = () => {
   const {data} = useFetch("https://dummyjson.com/posts");
   console.log(data);
   
  return (
    <section>
      <div className="cards container gap-2 hover:shadow-sm-hover">
        <div style={{ display: `flex`, flexDirection: `column` }}>
          <Carouselcom />
          <div
            style={{ marginTop: `60px`, marginBottom: `60px` }}
            className="cards"
          >
            {data.map((post) => (
              <Card key={post.id} item={post} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
