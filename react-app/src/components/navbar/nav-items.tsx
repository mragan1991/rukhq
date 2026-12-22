import AssuredWorkloadOutlinedIcon from '@mui/icons-material/AssuredWorkloadOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import DataExplorationOutlinedIcon from '@mui/icons-material/DataExplorationOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import ScheduleSendOutlinedIcon from '@mui/icons-material/ScheduleSendOutlined';

const navItems = [
  {
    name: 'Home',
    url: '/home',
    icon: <HomeOutlinedIcon />,
    links: []
  },
  {
    name: 'Scheduling',
    url: '/schedule',
    icon: <CalendarMonthOutlinedIcon />,
    links: [
      {
        name: 'Full Schedule',
        path: '/schedule/full'
      },
      {
        name: 'Classes',
        path: '/schedule/classes'
      },
      {
        name: 'Appointments',
        path: '/schedule/appointments'
      }
    ]
  },
  {
    name: 'Customers',
    url: '/customers',
    icon: <PersonAddOutlinedIcon  />,
    links: [
      {
        name: 'Clients',
        path: '/customers/clients'
      },
      {
        name: 'Segments',
        path: '/customers/segments'
      },
      {
        name: 'Comments',
        path: '/customers/comments'
      }
    ]
  },
  {
    name: 'Marketing',
    url: '/marketing',
    icon: <ScheduleSendOutlinedIcon />,
    links: [
      {
        name: 'Dashboards',
        path: '/marketing/dashboards'
      },
      {
        name: 'Lead Management',
        path: '/marketing/lead-management'
      },
      {
        name: 'Forms',
        path: '/marketing/forms'
      },
      {
        name: 'Broadcasts',
        path: '/marketing/broadcasts'
      },
      {
        name: 'Referrals',
        path: '/marketing/referrals'
      },
      {
        name: 'Testimonials',
        path: '/marketing/testimonials'
      },
      {
        name: 'Tasks',
        path: '/marketing/tasks'
      },
      {
        name: 'Achievements',
        path: '/marketing/achievements'
      },
      {
        name: 'Challenges',
        path: '/marketing/challenges'
      },
    ]
  },
  {
    name: 'Analytics',
    url: '/analytics',
    icon: <DataExplorationOutlinedIcon />,
    links: [
      {
        name: 'Dashboards',
        path: '/analytics/dashboards'
      },
      {
        name: 'Reports',
        path: '/analytics/reports'
      },
      {
        name: 'Benchmarks',
        path: '/analytics/benchmarks'
      },
    ] 
  },
  {
    name: 'Staff',
    url: '/staff',
    icon: <GroupOutlinedIcon  />,
    links: [
      {
        name: 'Team',
        path: '/staff/team'
      },
      {
        name: 'My Availability',
        path: '/staff/availability'
      }
    ]
  },
  {
    name: 'Payroll',
    url: '/payroll',
    icon: <AssuredWorkloadOutlinedIcon  />,
    links: [
      {
        name: 'Payments',
        path: '/payroll/payments'
      },
      {
        name: 'Reports',
        path: '/payroll/reports'
      }
    ]
  },
  
]

export default navItems;