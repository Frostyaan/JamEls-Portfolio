export const text = {
  app: {
    hero: {
      eyebrow: 'English learning courses',
      title: 'Build confident everyday English.',
      description: 'Choose a focused course, send your application, and let JamEls place you into the right English learning path.',
      statisticsLabel: 'Course statistics',
      course: 'course',
      application: 'application'
    },
    workspaceLabel: 'Course application workspace',
    applicationFormLabel: 'Application form',
    recentApplications: 'Recent applications',
    loadingApplications: 'Loading applications...'
  },
  form: {
    title: 'Apply now',
    name: 'Name',
    surname: 'Surname',
    phone: 'Phone',
    course: 'Course',
    namePlaceholder: 'Anna',
    surnamePlaceholder: 'Taylor',
    phonePlaceholder: '+1 202 555 0100',
    chooseCourse: 'Choose a course',
    sending: 'Sending...',
    submit: 'Send application',
    validation: {
      nameRequired: 'Name is required',
      surnameRequired: 'Surname is required',
      phoneRequired: 'Phone is required',
      phoneInvalid: 'Use digits, spaces, and an optional leading plus',
      courseRequired: 'Choose a course'
    },
    feedback: {
      invalid: 'Check the highlighted fields.',
      success: 'Your application was sent.',
      failure: 'Application could not be sent.'
    }
  },
  courses: {
    eyebrow: 'Available programs',
    title: 'Course catalog',
    refreshLabel: 'Refresh courses',
    loading: 'Loading courses...',
    unavailable: 'Courses are not available right now.',
    description: 'Structured speaking, listening, and vocabulary practice for steady progress.'
  },
  applications: {
    unavailable: 'Applications could not be loaded.',
    empty: 'No applications have been submitted yet.',
    tableLabel: 'Recent course applications',
    student: 'Student',
    phone: 'Phone',
    course: 'Course'
  }
} as const;
