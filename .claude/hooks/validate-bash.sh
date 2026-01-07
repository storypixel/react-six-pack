#!/bin/bash
# Pre-tool validation hook for Bash commands
# Blocks dangerous operations before they execute

TOOL_INPUT="$1"

# Block force pushes to main/master
if echo "$TOOL_INPUT" | grep -qE "git push.*(-f|--force).*(main|master)"; then
    echo "BLOCKED: Force push to main/master is not allowed"
    exit 1
fi

# Block hard resets to remote
if echo "$TOOL_INPUT" | grep -qE "git reset --hard origin/"; then
    echo "BLOCKED: Hard reset to remote requires explicit approval"
    exit 1
fi

# Block rm -rf on dangerous paths
if echo "$TOOL_INPUT" | grep -qE "rm -rf\s+(/|\.\.|\~|/Users/swilson/Projects|/Users/swilson/Documents)"; then
    echo "BLOCKED: Dangerous recursive delete detected"
    exit 1
fi

# Block deletion of .claude configuration
if echo "$TOOL_INPUT" | grep -qE "rm.*\.claude"; then
    echo "BLOCKED: Cannot delete .claude configuration"
    exit 1
fi

# Block npm/pip install of suspicious packages (basic check)
if echo "$TOOL_INPUT" | grep -qE "(npm|pip) install.*(eval|exec|shell|backdoor)"; then
    echo "BLOCKED: Suspicious package name detected"
    exit 1
fi

exit 0
