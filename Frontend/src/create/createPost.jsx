import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Button, FormControl, InputBase, styled, TextareaAutosize } from "@mui/material";
import toast from "react-hot-toast";

//Material Icons
import AddCircleIcon from '@mui/icons-material/AddCircle';

//Components
import { DataContext } from "../context/dataProvider";
import { createPost, uploadFile } from "../service/api";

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

const CreatePost = () => {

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

    useEffect(() => {
        const getImage = async () => {
            if (file) {
                const data = new FormData();
                data.append("name", file.name);
                data.append("file", file);

                //Call Upload-File Ali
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

    const handleChange = (e) => {
        setPost({ ...post, [e.target.name]: e.target.value });
    }

    const savePost = async () => {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            toast.error("Please login to publish!");
            navigate("/login");  // redirect if not logged in
            return;
        }

        //Validation
        if (!post.title || !post.description) {
            return toast.error("Title and Description are required!")
        }


        //Call Publish/Create Post Api
        let response = await createPost(post);
        if (response) {
            toast.success("Post publish Sccessfully");
            navigate("/");
        }
    }


    const URL = post.picture ? post.picture : "https://images.unsplash.com/photo-1543128639-4cb7e6eeef1b?";
    return (
        <>
            <Container>
                <Image src={URL} alt="Banner Image" />

                <FormControlStyling>
                    <label htmlFor="fileInput">
                        <AddCircleIcon fontSize="large" color="action" />
                    </label>
                    <input type="file" id="fileInput" style={{ display: "none" }} onChange={(e) => { setFile(e.target.files[0]); }} />

                    <InputStyling placeholder="Title" onChange={(e) => { handleChange(e) }} name="title" />
                    <Button variant="contained" onClick={() => { savePost(); }}>Publish</Button>
                </FormControlStyling>

                <TextareaAutosizeStyling minRows={5} placeholder="Tell your story..." onChange={(e) => { handleChange(e) }} name="description" />
            </Container>
        </>
    )
}

export default CreatePost;