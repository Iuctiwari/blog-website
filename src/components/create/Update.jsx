import React, { useState, useEffect } from "react";
import {
  Box,
  styled,
  TextareaAutosize,
  Button,
  FormControl,
  InputBase,
} from "@mui/material";
import { AddCircle as Add } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";

import { API } from "../../service/api";

const Container = styled(Box)(({ theme }) => ({
  margin: "50px 100px",
  [theme.breakpoints.down("md")]: {
    margin: 0,
  },
}));

const Image = styled("img")({
  width: "100%",
  height: "50vh",
  objectFit: "cover",
});

const StyledFormControl = styled(FormControl)`
  margin-top: 10px;
  display: flex;
  flex-direction: row;
`;

const InputTextField = styled(InputBase)`
  flex: 1;
  margin: 0 30px;
  font-size: 25px;
`;

const StyledTextArea = styled(TextareaAutosize)`
  width: 100%;
  border: none;
  margin-top: 50px;
  font-size: 18px;
  &:focus-visible {
    outline: none;
  }
`;

const initialPost = {
  title: "",
  description: "",
  picture: "",
  username: "codeforinterview",
  categories: "Tech",
  createdDate: new Date(),
};

const Update = () => {
  const navigate = useNavigate();
  const [post, setPost] = useState(initialPost);
  const [file, setFile] = useState("");
  const { id } = useParams();

  const fallbackImage =
    "https://images.unsplash.com/photo-1543128639-4cb7e6eeef1b?ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wJTIwc2V0dXB8ZW58MHx8MHx8&ixlib=rb-1.2.1&w=1000&q=80";

  // Fetch existing post
  useEffect(() => {
    const fetchData = async () => {
      let response = await API.getPostById(id);
      if (response.isSuccess) {
        setPost(response.data);
      }
    };
    fetchData();
  }, [id]);

  // Update file state on file select
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Update post state on input change
  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  // Handle update with FormData
  const updateBlogPost = async () => {
    const formData = new FormData();
    formData.append("title", post.title);
    formData.append("description", post.description);
    formData.append("categories", post.categories);

    if (file) {
      formData.append("file", file); // ✅ append file only if selected
    }

    const response = await API.updatePost(formData, null, null, id); // pass id via SERVICE_URLS
    if (response.isSuccess) {
      navigate(`/details/${id}`);
    } else {
      alert("❌ Failed to update post");
    }
  };

  return (
    <Container>
      <Image src={post.picture || fallbackImage} alt="post" />

      <StyledFormControl>
        <label htmlFor="fileInput">
          <Add fontSize="large" color="action" />
        </label>
        <input
          type="file"
          id="fileInput"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <InputTextField
          onChange={handleChange}
          value={post.title}
          name="title"
          placeholder="Title"
        />
        <Button
          onClick={updateBlogPost}
          variant="contained"
          color="primary"
        >
          Update
        </Button>
      </StyledFormControl>

      <StyledTextArea
        rowsMin={5}
        placeholder="Tell your story..."
        name="description"
        onChange={handleChange}
        value={post.description}
      />
    </Container>
  );
};

export default Update;
