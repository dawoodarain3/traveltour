import { agentfetch } from "@/api/user";
import { Box, Button, FileUpload, Menu, Portal, Table } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Agentedit from "@/components/Agentedit";

function Agent() {
  const [isOpen, setIsOpen] = useState(false);
  const [agents, setAgents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = useNavigate();
  async function getagents() {
    const agents = await agentfetch();
    setAgents(agents.data.agents);
  }
  function relocate() {
    navigate("/create-agent");
  }

  const openmodal = (id) => {
    setSelectedId(id);
    setIsOpen(true);
  };

  useEffect(() => {
    getagents();
  }, [isOpen]);
  return (
    <Box>
      {isOpen && <Agentedit setIsOpen={setIsOpen} id={selectedId} />}
      <Button onClick={relocate}>Create New +</Button>
      <Table.Root>
        <Table.Caption />
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Username</Table.ColumnHeader>
            <Table.ColumnHeader>Name</Table.ColumnHeader>
            <Table.ColumnHeader>Password</Table.ColumnHeader>
            <Table.ColumnHeader>Action</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {agents.map((agent) => (
            <Table.Row key={agent._id}>
              <Table.Cell>{agent.username}</Table.Cell>
              <Table.Cell>{agent.name}</Table.Cell>
              <Table.Cell>{agent.password.replace(/./g, "*")}</Table.Cell>
              <Table.Cell>
                <Menu.Root>
                  <Menu.Trigger asChild>
                    <Button variant="outline">Action</Button>
                  </Menu.Trigger>

                  <Portal>
                    <Menu.Positioner>
                      <Menu.Content>
                        <Menu.Item value="edit">
                          <Box flex="1" onClick={() => openmodal(agent._id)}>
                            Edit
                          </Box>
                        </Menu.Item>

                        <Menu.Item value="export">
                          <FileUpload.Root>
                            <FileUpload.HiddenInput />
                            <FileUpload.Trigger asChild>
                              <Box flex="1">Upload Excel File</Box>
                            </FileUpload.Trigger>
                            <FileUpload.List />
                          </FileUpload.Root>
                        </Menu.Item>
                      </Menu.Content>
                    </Menu.Positioner>
                  </Portal>
                </Menu.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}

export default Agent;
