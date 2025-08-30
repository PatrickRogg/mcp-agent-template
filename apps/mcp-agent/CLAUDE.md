# Claude Development Environment

## Project Overview

This is a **self-building agent** project that deploys MCP (Model Context Protocol) agents to Hetzner Cloud VMs. The main application is an MCP server located in `apps/mcp-agent` that gets containerized and deployed automatically.

## Environment Setup

### Deployment Infrastructure
- **Cloud Provider**: Hetzner Cloud (cx11 instances - 1 vCPU, 2GB RAM)
- **OS**: Ubuntu 24.04 LTS with Docker, Docker Compose
- **Security**: UFW firewall, fail2ban, SSH key-only auth
- **Deployment**: Automated via `deployment/setup-agent.py`

### MCP Agent
- **Location**: `apps/mcp-agent/`
- **Runtime**: Bun with TypeScript
- **Framework**: Hono + @hono/mcp for HTTP transport
- **Port**: Exposed on port 7000 (VM) / 7000 (local)
- **Access**: HTTP endpoint at `http://VM_IP:7000/mcp`

## Development Workflow

### Making Changes
1. **Edit Code**: Make changes to the codebase as needed
2. **Type Check**: Run `pnpm typecheck` to verify TypeScript types
3. **Commit Changes**: Always commit your changes after completing tasks
4. **Deploy**: The deployment script packages the entire repo and uploads to VM

### Key Commands
```bash
# Type checking
pnpm typecheck

# Local development (MCP agent)
cd apps/mcp-agent
bun run dev

# Deployment (from deployment/ directory)
python3 setup-agent.py
```

### Project Structure
- `apps/mcp-agent/` - Main MCP server application
- `deployment/` - Hetzner Cloud deployment automation
- `packages/` - Shared workspace packages
- Root uses pnpm workspaces with Turbo for monorepo management

## Development Guidelines

- **Always commit** completed changes to maintain deployment consistency
- **Use pnpm typecheck** before major changes to catch type issues
- **Test locally** with `bun run dev` in the MCP agent directory
- The deployment copies the entire repository, so all changes are included in deployments

## Post-Deployment

After VM deployment:
1. SSH into VM: `ssh -i ~/.ssh/mcp_agent_key developer@VM_IP`
2. Run `claude` CLI to complete Anthropic authentication
3. MCP agent runs automatically via Docker Compose
