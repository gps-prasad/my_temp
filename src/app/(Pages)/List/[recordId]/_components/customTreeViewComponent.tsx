import * as React from 'react';
import { styled, useTheme, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SvgIconProps } from '@mui/material/SvgIcon';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import {
  TreeItem2Content,
  TreeItem2IconContainer,
  TreeItem2Root,
  TreeItem2GroupTransition,
} from '@mui/x-tree-view/TreeItem2';
import { useTreeItem2 } from '@mui/x-tree-view/useTreeItem2';
import { TreeItem2Provider } from '@mui/x-tree-view/TreeItem2Provider';
import { TreeItem2Icon } from '@mui/x-tree-view/TreeItem2Icon';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';

import { useTreeViewApiRef } from '@mui/x-tree-view/hooks/useTreeViewApiRef';

declare module 'react' {
  interface CSSProperties {
    '--tree-view-color'?: string;
    '--tree-view-bg-color'?: string;
  }
}

interface StyledTreeItemProps {
  itemId: string;
  label: string;
  labelIcon?: React.ElementType<SvgIconProps>;
  labelInfo?: string;
  children?: React.ReactNode;
  value?: any;
  onSelect?: (event: React.MouseEvent, itemId: string) => void;
  color?: string;
  bgColor?: string;
  colorForDarkMode?: string;
  bgColorForDarkMode?: string;
}

const CustomTreeItemContent = styled(TreeItem2Content)(({ theme }) => ({
  padding: theme.spacing(1),
  paddingLeft: '12px',
  borderRadius: 0,
  transition: 'all 0.05s',
  '&.expanded': {
    fontWeight: theme.typography.fontWeightMedium,
  },
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
  '& .MuiSvgIcon-root': {
    fontSize:'18px',
  },
  '&.selected:not(.has-children)': {
    backgroundColor: '#D8EBE7',
    borderLeft: `${theme.spacing(0.5)} solid green`,
  },
  '&.expanded.has-children': {
    borderBottom:'1px solid',
    borderColor: `${theme.palette.borderColor}`
  },
  '&.focused': {
      outline: `2px solid ${alpha(theme.palette.primary.main, 0.3)}`,
    },
}));


const CustomTreeItemIconContainer = styled(TreeItem2IconContainer)(({ theme }) => ({
  marginRight: theme.spacing(0),
}));

const CustomTreeItemGroupTransition = styled(TreeItem2GroupTransition)(({ theme }) => ({
  marginLeft: '0',
  paddingLeft: '18px',
  '& .content': {
    paddingLeft: '14px',
  },
}));

const CustomTreeItemRoot = styled(TreeItem2Root)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.borderColor}`,
  borderRadius: 0,
}));

const CustomTreeItem = React.forwardRef(function CustomTreeItem(
  props: StyledTreeItemProps,
  ref: React.Ref<HTMLLIElement>
) {
  const theme = useTheme();
  const {
    itemId,
    label,
    labelIcon: LabelIcon,
    labelInfo,
    value,
    onSelect,
    children,
    color,
    bgColor,
    colorForDarkMode,
    bgColorForDarkMode,
  } = props;

  const {
    getRootProps,
    getContentProps,
    getIconContainerProps,
    getLabelProps,
    getGroupTransitionProps,
    status,
  } = useTreeItem2({ itemId, label, children, rootRef: ref });

  const style = {
    '--tree-view-color': theme.palette.mode !== 'dark' ? color : colorForDarkMode,
    '--tree-view-bg-color':
      theme.palette.mode !== 'dark' ? bgColor : bgColorForDarkMode,
  };

  return (
    <TreeItem2Provider itemId={itemId}>
      <CustomTreeItemRoot onClick={(e)=>{e.stopPropagation();onSelect?.(e, value)}} {...getRootProps({ style })}>
        <CustomTreeItemContent
          {...getContentProps({
            className: `content${status.selected ? ' selected' : ''}${
              status.expanded ? ' expanded' : ''
            }${status.focused ? ' focused' : ''}${
              children ? ' has-children' : ''
            }`,
          })}
        >
          {children && <CustomTreeItemIconContainer {...getIconContainerProps()}>
            <TreeItem2Icon status={status} />
          </CustomTreeItemIconContainer>}
          <Box
            sx={{
              display: 'flex',
              flexGrow: 1,
              alignItems: 'center',
              justifyContent: 'space-between',
              pr: 0.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {LabelIcon&&<Box component={LabelIcon} sx={{ mr: 1 }} />}
              <Typography
                {...getLabelProps({
                  variant: 'body2',
                  sx: { fontWeight: 'inherit' },
                })}
              >
                {label}
              </Typography>
            </Box>
            {labelInfo && (
              <Typography
                variant="caption"
                sx={{
                  fontSize: '12px',
                  backgroundColor: theme.palette.primary.main,
                  color: 'white',
                  px: 1,
                  borderRadius: '4px',
                }}
              >
                {labelInfo}
              </Typography>
            )}
          </Box>
        </CustomTreeItemContent>
        {children && (
          <CustomTreeItemGroupTransition {...getGroupTransitionProps()} />
        )}
      </CustomTreeItemRoot>
    </TreeItem2Provider>
  );
});

function EndIcon() {
  return <div style={{ width: 24 }} />;
}

export default function customTreeViewComponent({data,activeContent,setActiveContent}:{data:any,activeContent?:string,setActiveContent:any}) {
  const apiRef = useTreeViewApiRef();
  const [selectedItemId, setSelectedItemId] = React.useState<string | null>(activeContent || null);
  const handleSelect = (event:any, value:any) => {
    console.log(value)
    if (value===null || value.type==="Group") {
      return 
    }
    setSelectedItemId(value.id)
    console.log(value.id)
    setActiveContent(value.value)
  }
  return (
    <Box sx={{ backgroundColor: (theme) => theme.palette.grey[50], }}>
      <SimpleTreeView
        aria-label="gmail"
        defaultExpandedItems={['3']}
        selectedItems={selectedItemId}
        apiRef={apiRef}
        slots={{
          expandIcon: ArrowRightIcon,
          collapseIcon: ArrowDropDownIcon,
          endIcon: EndIcon,
        }}
        sx={{ flexGrow: 1, maxWidth: 1000 }}
      > {renderSchoolModules(data,handleSelect)}
      </SimpleTreeView>
    </Box>
  );
}


const renderSchoolModules = (data:any,onSelect:any) => {
  return data.map((item:any) => {
    const isLeaf = item.type === "Module";
    const isDetails = item.id === "__details__";
    const hasChildren = !!item.children?.length;
    const labelIcon = !isDetails && !hasChildren ? FileCopyOutlinedIcon : undefined;

    return (
      <CustomTreeItem
        key={item.id}
        itemId={item.id}
        label={item.name}
        labelIcon={labelIcon}
        value={{ type: item.type, value: item.value, id: item.id }}
        onSelect={onSelect}
      >
        {hasChildren ? renderSchoolModules(item.children,onSelect) : null}
      </CustomTreeItem>
    );
  });
};

