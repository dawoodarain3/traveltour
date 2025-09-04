import {
  Box,
  Input,
  Field,
  Stack,
  Button,
  CloseButton,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { PasswordInput } from "./ui/password-input";
import { getagent,updateagent } from "@/api/user";

function Agentedit({ setIsOpen, id }) {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  async function updateagents(e) {
    e.preventDefault();
    try{
      const res = await updateagent(id,username,name,password);
      if (res){
        alert(message);
      }
    }
    catch(err){
      throw new Error("ERROR",err);
    }
  }

  async function agentdata(id) {
    try {
      const res = await getagent(id);
      if (res) {
        setUsername(res.data?.agent?.username);
        setName(res.data?.agent?.name);
      }
    } catch (err) {
      throw new Error("ERROR", err);
    }
  }
  const closemodal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    agentdata(id);
  }, [id]);
  return (
    <Box>
      <Box>
        <Box>Edit Agent</Box>
        <CloseButton onClick={closemodal} />
      </Box>
      <form onSubmit={updateagents}>
        <Stack>
          <Field.Root>
            <Field.Label>Username</Field.Label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Field.Root>

          <Field.Root>
            <Field.Label>Name</Field.Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field.Root>

          <Field.Root>
            <Field.Label>Password</Field.Label>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field.Root>
          <Button type="submit">Save Changes</Button>
        </Stack>
      </form>
    </Box>
  );
}

export default Agentedit;
