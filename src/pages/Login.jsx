import React, { useState } from "react";
import { Box, Field, Stack, Input, Button } from "@chakra-ui/react";
import { PasswordInput } from "@/components/ui/password-input";
import { loginfunction } from "@/api/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function submitlogin(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginfunction(username, password);
      if (res) {
        localStorage.setItem("token", res.data.token);
        navigate("/view-agent");
      }
    } catch (err) {
      setLoading(false);
    }
  }
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return (
    <Box>
      <form onSubmit={submitlogin}>
        <Stack>
          <Field.Root>
            <Field.Label>Username</Field.Label>
            <Input
              placeholder="Enter Username Here!"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label>Password</Field.Label>
            <PasswordInput
              placeholder="Enter Password Here!"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field.Root>
        </Stack>
        <Button loading={loading} type="submit">
          Login
        </Button>
      </form>
    </Box>
  );
}

export default Login;
