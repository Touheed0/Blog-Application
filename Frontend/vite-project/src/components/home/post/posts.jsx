import { useEffect, useState } from "react";
import { Box, Grid, styled, Typography } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";

//Components
import { getAllPosts } from "../../../service/api";
import { addElipsis } from "../../../utils/common-utils";

//Styling
const Container = styled(Box)`
    border: 1px solid #d3cede;
    border-radius: 10px;
    margin: 10px;
    height: 350px;
    display: flex;
    flex-direction: column;
    align-items: center;
    & > p {
        padding: 0 5px 5px 5px;
    }
`

const Image = styled("img")({
    width: "100%",
    borderRadius: "10px 10px 0 0",
    objectFit: "cover",
    height: 150
})

const Text = styled(Typography)`
    color: #878787;
    font-size: 12px;
`

const Heading = styled(Typography)`
    font-size: 18px;
    font-weight: 600;
`

const Details = styled(Typography)`
    font-size: 14px;
    word-break: break-all;
`

const Posts = () => {
    const [posts, setPosts] = useState([]);

    const [searchParams] = useSearchParams();
    const category = searchParams.get("category");

    useEffect(() => {
        const fetchData = async () => {
            //Fetching All-Posts Api 
            const response = await getAllPosts({ category: category || "" });
            if (response) {
                setPosts(response);
            }
        };
        fetchData();
    }, [category]);

    return (
        <>
            <Grid container spacing={2}>
                {
                    posts && posts.length > 0 ? posts.map(post => (
                        <Grid size={{ lg: 3, sm: 4, xs: 12 }} key={post._id}>
                            <Link to={`/details/${post._id}`} style={{ textDecoration: "none",color:"inherit" }}>
                                <Container>
                                    <Image src={post.picture || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-"} alt="Blog Image" />
                                    <Text>{post.categories}</Text>
                                    <Heading>{addElipsis(post.title, 15)}</Heading>
                                    <Text>{post.username}</Text>
                                    <Details>{addElipsis(post.description, 100)}</Details>
                                </Container>
                            </Link>
                        </Grid>
                    )) :
                        <Box style={{ color: "#878787", margin: "30px 80px", fontSize: 18 }}>No posts available</Box>
                }
            </Grid>
        </>
    );
};

export default Posts;