import { Grid } from "@mui/material";

//Components
import Banner from "./banner";
import Categories from "./categories";
import Posts from "./post/posts";

const Home = () => {
    return (
        <>
            <Banner />

            {/* Left side */}
            <Grid container>
                <Grid size={{ lg: 2, sm: 2, xs: 12 }}>
                    <Categories />
                </Grid>

                {/* Right side */}
                <Grid size={{ lg: 10, sm: 10, xs: 12 }}>
                    <Posts />
                </Grid>
            </Grid>
        </>
    )
}

export default Home;