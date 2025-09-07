import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Box, Button, FormControl, InputBase, styled, TextareaAutosize } from "@mui/material";
import toast from "react-hot-toast";

//Material Icons
import AddCircleIcon from '@mui/icons-material/AddCircle';

//Components
import { DataContext } from "../context/dataProvider";
import { getPostById, updatePost, uploadFile } from "../service/api";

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

const FormControlStyling = styled(FormControl)`
    margin-top: 10px;
    display: flex;
    flex-direction: row;
`

const InputStyling = styled(InputBase)`
    flex: 1;
    margin: 0 30px;
    font-size: 20px;
`

const TextareaAutosizeStyling = styled(TextareaAutosize)`
    width: 100%;
    font-size: 18px;
    margin-top: 30px;
    border: none;
    &:focus-visible{
        outline: none;
    }
`

const UpdatePost = () => {

    const [post, setPost] = useState({
        title: "",
        description: "",
        picture: "",
        username: "",
        categories: "",
        createdDate: new Date()
    });
    const [file, setFile] = useState("");
    const location = useLocation();
    const { account } = useContext(DataContext);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const getImage = async () => {
            if (file) {
                const data = new FormData();
                data.append("name", file.name);
                data.append("file", file);

                // API call
                const response = await uploadFile(data);
                setPost(prev => ({ ...prev, picture: response.imageUrl }));
            }
        };
        getImage();

        setPost(prev => ({
            ...prev,
            categories: location.search?.split("=")[1] || "All",
            username: account.username
        }));
    }, [file]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await getPostById(id);
            if (response) {
                setPost(response);
            }
        }
        fetchData();
    }, [])

    const handleChange = (e) => {
        setPost({ ...post, [e.target.name]: e.target.value });
    }

    const updateBlogPost = async () => {
        let response = await updatePost(post);
        if (response) {
            toast.success("Post updated successfully!");
            navigate(`/details/${id}`);
        } else {
            toast.error("Failed to update post");
        }
    }


    const URL = post.picture ? post.picture : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-";
    return (
        <>
            <Container>
                <Image src={URL} alt="Banner Image" />

                <FormControlStyling>
                    <label htmlFor="fileInput">
                        <AddCircleIcon fontSize="large" color="action" />
                    </label>
                    <input type="file" id="fileInput" style={{ display: "none" }} onChange={(e) => { setFile(e.target.files[0]); }} />

                    <InputStyling placeholder="Title" value={post.title} onChange={(e) => { handleChange(e) }} name="title" />
                    <Button variant="contained" onClick={() => { updateBlogPost(); }}>Update</Button>
                </FormControlStyling>

                <TextareaAutosizeStyling minRows={5} placeholder="Tell your story..." value={post.description} onChange={(e) => { handleChange(e) }} name="description" />
            </Container>
        </>
    )
}

export default UpdatePost;