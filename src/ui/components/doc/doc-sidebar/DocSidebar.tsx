import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
} from '@/external/ui/components/core/sidebar';
import { GroupControl } from '../group-control';
import { Toolbar } from '../tools';

export const DocSidebar = () => {
  return (
    <Sidebar variant="sidebar">
      <SidebarHeader>
        <SidebarGroup>
          <Toolbar />
        </SidebarGroup>
      </SidebarHeader>
      <SidebarSeparator className="my-4" />
      <SidebarContent>
        <SidebarGroup>
          <GroupControl />
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
