import * as React from 'react';
import Box from '@mui/material/Box';
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';
import { useTreeViewApiRef } from '@mui/x-tree-view/hooks/useTreeViewApiRef';
import { useTheme } from '@mui/material/styles';
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import { TreeItem, treeItemClasses } from '@mui/x-tree-view/TreeItem';
import styles from './component11.module.css'; // Import the CSS module

type MuiXProduct = {
  id: string;
  name: string;
  type: string;
  children?: MuiXProduct[];
};

type CustomTreeViewComponentProps = {
  data: MuiXProduct[];
  setActiveContent: any;
  active?: string;
  displayIcons?: boolean;
};

const getItemLabel = (item: MuiXProduct) => item.name;

const CustomTreeItem = (item: any, displayIcons: boolean) => {
  return (
    <TreeItem itemId={item.itemId || ''} label={item.label}>
      {item.children.props.itemsToRender.map((i: any, ind: number) => {
        return (
          <TreeItem
            onClick={(e) => e.stopPropagation()}
            key={ind}
            itemId={i.itemId}
            label={
              <div className={styles.treeviewLabelContent}>
                <span>{i.label}</span>
                {displayIcons && <span className={styles.treeviewLabelCount}>3</span>}
              </div>
            }
          />
        );
      })}
    </TreeItem>
  );
};

export default function CustomTreeViewComponent({
  data,
  setActiveContent,
  active,
  displayIcons = true,
}: CustomTreeViewComponentProps) {
  const theme = useTheme();
  const apiRef = useTreeViewApiRef();
  const [selectedItemId, setSelectedItemId] = React.useState('');

  const handleItemSelection = (itemId: string | null) => {
    console.log(itemId);
    if (itemId === null || apiRef.current?.getItem(itemId).type === 'Group') {
      return;
    }
    setActiveContent(apiRef.current?.getItem(itemId).value);
    setSelectedItemId(itemId);
  };

  const renderIcon = displayIcons ? FileCopyOutlinedIcon : undefined;

  return (
    <Box
      className={`${styles.treeviewScrollContainer} ${displayIcons ? styles.treeviewBackgroundGrey : ''}`}
    >
      <RichTreeView
        sx={{
          [`& .${treeItemClasses.content}.${treeItemClasses.selected}.${treeItemClasses.focused}`]: {
            backgroundColor: 'transparent',
          },
          [`& .${treeItemClasses.content}.${treeItemClasses.selected}`]: {
            backgroundColor: 'transparent',
          },
          [`& .${treeItemClasses.content}`]: {
            paddingY: theme.spacing(0.7),
          },
          [`& .${treeItemClasses.root}`]: {
            boxSizing: 'border-box',
            borderBottom: displayIcons ? `1px solid ${theme.palette.divider}` : 'none', // Use theme.palette.divider for borderColor
            borderRadius: 0,
          },
          [`& .${treeItemClasses.root}[aria-selected="true"]:not([aria-expanded])`]: {
            backgroundColor: '#D8EBE7',
            borderLeft: `${theme.spacing(0.5)} solid green`,
          },
          [`& .${treeItemClasses.root}[aria-selected="true"]:not([aria-expanded]) .${treeItemClasses.content}`]: {
            paddingLeft:'4px',
          },
          'ul.MuiCollapse-root': {
            paddingLeft: theme.spacing(4),
          },
        }}
        slots={{ endIcon: renderIcon, item: (item: any) => CustomTreeItem(item, displayIcons) }}
        items={data}
        apiRef={apiRef}
        selectedItems={selectedItemId}
        onSelectedItemsChange={(event, itemId) => handleItemSelection(itemId)}
        getItemLabel={getItemLabel}
      />
    </Box>
  );
}
