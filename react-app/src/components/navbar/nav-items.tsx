import AssuredWorkloadOutlinedIcon from '@mui/icons-material/AssuredWorkloadOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import DataExplorationOutlinedIcon from '@mui/icons-material/DataExplorationOutlined';
import GroupIcon from '@mui/icons-material/Group';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import ScheduleSendOutlinedIcon from '@mui/icons-material/ScheduleSendOutlined';

const navItems = (adminView: boolean) => {
  return adminView
    ? [
        {
          name: 'Home',
          url: '/home',
          icon: <HomeOutlinedIcon />,
          links: [],
        },
        {
          name: 'Scheduling',
          url: '/admin/schedule',
          icon: <CalendarMonthOutlinedIcon />,
          links: [
            {
              name: 'Full Schedule',
              path: '/admin/schedule/full',
            },
            {
              name: 'Classes',
              path: '/admin/schedule/classes',
            },
            {
              name: 'Privates',
              path: '/admin/schedule/appointments',
            },
          ],
        },
        {
          name: 'Customers',
          url: '/admin/customers',
          icon: <PersonAddOutlinedIcon />,
          links: [
            {
              name: 'Clients',
              path: '/admin/customers/clients',
            },
            {
              name: 'Segments',
              path: '/admin/customers/segments',
            },
            {
              name: 'Comments',
              path: '/admin/customers/comments',
            },
          ],
        },
        {
          name: 'Marketing',
          url: '/marketing',
          icon: <ScheduleSendOutlinedIcon />,
          links: [
            {
              name: 'Dashboards',
              path: '/marketing/dashboards',
            },
            {
              name: 'Lead Management',
              path: '/marketing/lead-management',
            },
            {
              name: 'Forms',
              path: '/marketing/forms',
            },
            {
              name: 'Broadcasts',
              path: '/marketing/broadcasts',
            },
            {
              name: 'Referrals',
              path: '/marketing/referrals',
            },
            {
              name: 'Testimonials',
              path: '/marketing/testimonials',
            },
            {
              name: 'Tasks',
              path: '/marketing/tasks',
            },
            {
              name: 'Achievements',
              path: '/marketing/achievements',
            },
            {
              name: 'Challenges',
              path: '/marketing/challenges',
            },
          ],
        },
        {
          name: 'Analytics',
          url: '/analytics',
          icon: <DataExplorationOutlinedIcon />,
          links: [
            {
              name: 'Dashboards',
              path: '/analytics/dashboards',
            },
            {
              name: 'Reports',
              path: '/analytics/reports',
            },
            {
              name: 'Benchmarks',
              path: '/analytics/benchmarks',
            },
          ],
        },
        {
          name: 'Staff',
          url: '/staff',
          icon: <GroupOutlinedIcon />,
          links: [
            {
              name: 'Team',
              path: '/staff/team',
            },
            {
              name: 'My Availability',
              path: '/staff/availability',
            },
          ],
        },
        {
          name: 'Payroll',
          url: '/payroll',
          icon: <AssuredWorkloadOutlinedIcon />,
          links: [
            {
              name: 'Payments',
              path: '/payroll/payments',
            },
            {
              name: 'Reports',
              path: '/payroll/reports',
            },
          ],
        },
      ]
    : [
        {
          name: 'Home',
          url: '/home',
          icon: <HomeOutlinedIcon />,
        },
        {
          name: 'Schedule',
          url: '/schedule',
          icon: <CalendarMonthOutlinedIcon />,
          links: [
            {
              name: 'Classes',
              path: '/schedule/classes',
            },
            {
              name: 'Privates',
              path: '/schedule/privates',
            },
          ],
        },
        {
          name: 'Pricing',
          url: '/pricing',
          icon: <AttachMoneyIcon />,
        },
        {
          name: 'Team',
          url: '/team',
          icon: <GroupIcon />,
        },
        {
          name: 'Contact',
          url: '/contact',
          icon: <ContactPageIcon />,
        },
      ];
};

export default navItems;
