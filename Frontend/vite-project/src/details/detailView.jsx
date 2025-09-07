import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { Box, styled, Typography } from "@mui/material";

//Material Icons
import Edit from '@mui/icons-material/Edit';
import Delete from '@mui/icons-material/Delete';

//Components
import { deletePost, getPostById } from "../service/api";
import { DataContext } from "../context/dataProvider";
import Comments from "./comments/comments";


//Styling
const Container = styled(Box)(({ theme }) => ({
    margin: "65px 100px",
    [theme.breakpoints.down("md")]: {
        margin: 0
    }
}))

const Image = styled("img")({
    width: "100%",
    height: "50vh",
    objectFit: "cover"
})

const EditIcon = styled(Edit)`
    margin: 5px;
    padding: 5px;
    border: 1px solid black;
    border-radius: 10px;
    color: blue;
    cursor: pointer;
    transition: all .5s;
    &:hover {
        background: blue;
        color: white;
        border: 1px solid blue;
    }
`

const DeleteIcon = styled(Delete)`
    margin: 5px;
    padding: 5px;
    border: 1px solid black;
    border-radius: 10px;
    color: red;
    cursor: pointer;
    transition: all .5s;
    &:hover {
        background: red;
        color: white;
        border: 1px solid red;
    }
`

const Title = styled(Typography)`
    font-size: 38px;
    font-weight: 600;
    text-align: center;
    margin: 30px 0 10px 0;
    word-break: break-all;
`

const Auther = styled(Box)`
    color: #878787;
    margin: 20px 0;
    display: flex;
    justify-content: space-between;
`

const Description = styled(Typography)`
    word-break: break-all;
`

const DetailView = () => {
    const { id } = useParams();
    const [post, setPost] = useState({});
    const { account } = useContext(DataContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            //Call Post-By-id Api 
            const response = await getPostById(id);
            if (response) {
                setPost(response);
            }
        }
        fetchData();
    }, [id])

    const deleteBlog = async () => {
        //Call Delete-Post Api
        const response = await deletePost(post._id);
        if (response) {
            toast.success("Post deleted successfully!")
            navigate("/");
        } else {
            toast.error("Failed to delete post");
        }
    }

    const url = post.picture || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-"
    return (
        <>
            <Container>
                <Image src={url} alt="Blog Image" />
                <Box style={{ float: "right" }}>
                    {
                        account.username === post.username &&
                        <>
                            <Link to={`/update/${post._id}`}><EditIcon /></Link>
                            <DeleteIcon onClick={() => { deleteBlog(); }} />
                        </>
                    }
                </Box>
                <Title>{post.title}</Title>

                <Auther>
                    <Typography>Auther: <Box component="span" style={{ fontWeight: 600 }}>{post.username}</Box></Typography>
                    <Typography>{new Date(post.createdDate).toDateString()}</Typography>
                </Auther>

                <Description>{post.description}</Description>

                <Comments post={post} />
            </Container>
        </>
    )
}

export default DetailView;