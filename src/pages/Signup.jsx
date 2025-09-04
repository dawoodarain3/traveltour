import React, { useState } from "react";
import { Box, Field, Stack, Input, Button } from "@chakra-ui/react";
import { PasswordInput } from "@/components/ui/password-input";
import { useNavigate } from "react-router-dom";
import { signupfunction } from "@/api/auth";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function signupsubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signupfunction(username, name, password);
      if (res) {
        navigate("/login");
      }
    } catch (err) {
      setLoading(false);
    }
  }
  return (
    <Box>
      <Box>
        Create Agent
      </Box>
      <Stack>
        <form onSubmit={signupsubmit}>
          <Field.Root>
            <Field.Label>Username</Field.Label>
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>Name</Field.Label>
            <Input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>Password</Field.Label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field.Root>
          <Button loading={loading} type="submit">
            Create
          </Button>
        </form>
      </Stack>
    </Box>
  );
}

export default Signup;
