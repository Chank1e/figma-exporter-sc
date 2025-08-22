// Show UI
figma.showUI(__html__, { width: 300, height: 150 });

async function exportVariables() {
  const variables = await figma.variables.getLocalVariablesAsync();
  figma.ui.postMessage({
    type: "export",
    data: JSON.stringify(variables, null, 2),
  });
}

exportVariables();
