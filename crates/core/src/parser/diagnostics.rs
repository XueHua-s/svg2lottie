use roxmltree::Node;
use serde::Serialize;

/// Nonfatal omissions found while converting a document.
#[derive(Clone, Debug, PartialEq, Eq, Serialize)]
#[serde(tag = "code", rename_all = "kebab-case")]
#[non_exhaustive]
pub enum Warning {
    /// A subtree was skipped at this opening tag. Positions start at one.
    SkippedElement {
        element: String,
        line: u32,
        column: u32,
    },
}

#[derive(Default)]
pub(crate) struct Diagnostics {
    pub warnings: Vec<Warning>,
    pub omitted: usize,
}

impl Diagnostics {
    pub(super) fn skip(&mut self, node: Node<'_, '_>) {
        // Resolving XML positions scans the source. Bound both work and response size.
        if self.warnings.len() >= 32 {
            self.omitted += 1;
            return;
        }
        let pos = node.document().text_pos_at(node.range().start);
        self.warnings.push(Warning::SkippedElement {
            element: node.tag_name().name().to_owned(),
            line: pos.row,
            column: pos.col,
        });
    }
}
