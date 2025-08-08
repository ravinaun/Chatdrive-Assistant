/**
 * parseCommand.js
 *  To parse incoming WhatsApp messages.
 * List command returns the list of files present the given folder.
 * Move command moves the file to the given folder.
 * Delete command deletes the file. Ask for confirmation before deleting.
 * Summary command returns the summary of the files in the given folder.

 */

function parseCommand(message) {
  const trimmed = message.trim();

  // Split message by space and slash
  const parts = trimmed.split(/[\s\/]+/);
  const command = parts[0]?.toUpperCase();
  const target = parts.slice(1).join(' ') || null;

  switch (command) {
    case 'LIST':
    case 'MOVE':
    case 'DELETE':    
    case 'SUMMARY':    
      return {
        command,
        target,
      };
    
    default:
      return {
        command: 'UNKNOWN',
        target: message,
      };
  }
}

module.exports = { parseCommand };
