
'use client'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import styles from './request.module.css';
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, FormControl, FormHelperText, IconButton, Snackbar, Stack, Tab, Tabs, Typography } from '@mui/material';
import AsyncAutocomplete from '../../components/typeHead';
import { FormProvider, useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import formStyles from '@/app/styles/forms.module.css';
import * as Yup from 'yup';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomTextField from '../../components/customTextField';
import CustomDateField from '../../components/customDateField';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useEffect, useRef, useState } from 'react';
import CustomTabsComponent from '@/app/components/customTabsComponent';
import AttachmentCard from '@/app/components/attatchmentCard';
import AddIcon from '@mui/icons-material/Add';

const validationSchema = Yup.object({
    class: Yup.string().required('Class is required'),
    school: Yup.string().required('School is required'),
    board: Yup.string().required('Board is required'),
    branch: Yup.string().required('Branch is required'),
    firstName: Yup.string().required('First name is required'),
    lastName: Yup.string().required('Last name is required'),
    age: Yup.number().required('Age is required'),
    dob: Yup.date().required('Date of birth is required'),
    fatherFirstName: Yup.string().required('Father first name is required'),
    fatherLastName: Yup.string().required('Father last name is required'),
    fatherQualification: Yup.string().required('Father qualification is required'),
    fatherOccupation: Yup.string().required('Father occupation is required'),
    fatherEmail: Yup.string().email('Invalid email format').required('Father email is required'),
    fatherPhoneNumber: Yup.string().required('Father phone number is required'),
    motherFirstName: Yup.string().required('Mother first name is required'),
    motherLastName: Yup.string().required('Mother last name is required'),
    motherQualification: Yup.string().required('Mother qualification is required'),
    motherOccupation: Yup.string().required('Mother occupation is required'),
    motherEmail: Yup.string().email('Invalid email format').required('Mother email is required'),
    motherPhoneNumber: Yup.string().required('Mother phone number is required'),
    previousSchoolName: Yup.string().required('Previous school name is required'),
    previousSchoolBoard: Yup.string().required('Board is required'),
    previousSchoolClass: Yup.string().required('Class is required'),
    previousSchoolReason: Yup.string().required('Reason for change is required'),
});

export default function Request() {
      const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
          class: '',
          school: '',
          board: '',
          branch: '',
          firstName: '',
          lastName: '',
          age: 0,
          dob: new Date(),
          fatherFirstName: '',
          fatherLastName: '',
          fatherQualification: '',
          fatherOccupation: '',
          fatherEmail: '',
          fatherPhoneNumber: '',
          motherFirstName: '',
          motherLastName: '',
          motherQualification: '',
          motherOccupation: '',
          motherEmail: '',
          motherPhoneNumber: '',
          previousSchoolName: '',
          previousSchoolBoard: '',
          previousSchoolClass: '',
          previousSchoolReason: '',
        },
      });
    
      const {
        control,
        handleSubmit,
        watch,
        formState: { errors, dirtyFields},
      } = methods;
      const [sectionsState,setSectionsState] = useState({
        school: false,
        studentDetails: false,  
        parentsDetails: false,
        previousSchoolDetails: false,        
      });
      const [expandedSection, setExpandedSection] = useState({school: false,studentDetails: false,parentsDetails: false,previousSchoolDetails: false});
      const [activeTab, setActiveTab] = useState('1');
      const fileInputRef = useRef<HTMLInputElement | null>(null);
      const filesDataRef = useRef<null | FormData>(null);
      const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
      const AllFields = watch();
      useEffect(() => {
        if(AllFields.school && AllFields.board && AllFields.class && AllFields.branch){
          setSectionsState(prev => ({
            ...prev,
            school: true,      
          }));
        }
      }, [AllFields.school,AllFields.board,AllFields.class,AllFields.branch]);

      useEffect(() => {
        if (AllFields.firstName && AllFields.lastName && AllFields.age && AllFields.dob) {
          setSectionsState(prev => ({
            ...prev,
            studentDetails: true,      
          }));  
        }
      }, [AllFields.firstName,AllFields.lastName,AllFields.age,AllFields.dob]);

      useEffect(() => {
        if (AllFields.fatherFirstName && AllFields.fatherLastName && AllFields.fatherQualification && AllFields.fatherOccupation && AllFields.fatherEmail && AllFields.fatherPhoneNumber && AllFields.motherFirstName && AllFields.motherLastName && AllFields.motherQualification && AllFields.motherOccupation && AllFields.motherEmail && AllFields.motherPhoneNumber) {
          setSectionsState(prev => ({
            ...prev,
            parentsDetails: true,      
          }));  
        }
      }, [AllFields.fatherFirstName,AllFields.fatherLastName,AllFields.fatherQualification,AllFields.fatherOccupation,AllFields.fatherEmail,AllFields.fatherPhoneNumber,AllFields.motherFirstName,AllFields.motherLastName,AllFields.motherQualification,AllFields.motherOccupation,AllFields.motherEmail,AllFields.motherPhoneNumber]);

      useEffect(() => {
        if (AllFields.previousSchoolName && AllFields.previousSchoolBoard && AllFields.previousSchoolClass && AllFields.previousSchoolReason) {
          setSectionsState(prev => ({
            ...prev,
            previousSchoolDetails: true,      
          }));  
        }
      }, [AllFields.previousSchoolName,AllFields.previousSchoolBoard,AllFields.previousSchoolClass,AllFields.previousSchoolReason]);

      const onError = (error: any) => {
        console.log('Form Submitted', error);
        console.log(dirtyFields);
        const school = ['school','board','class','branch'];
        const studentDetails = ['firstName','lastName','age','dob'];
        const parentsDetails = ['fatherFirstName','fatherLastName','fatherQualification','fatherOccupation','fatherEmail','fatherPhoneNumber','motherFirstName','motherLastName','motherQualification','motherOccupation','motherEmail','motherPhoneNumber'];
        const previousSchoolDetails = ['previousSchoolName','previousSchoolBoard','previousSchoolClass','previousSchoolReason'];
        const state = expandedSection;
        if(error){
          Object.keys(error).forEach((key: string) => {
            console.log(key); 
            if(school.includes(key)){
              state.school = true;
            }
            if(studentDetails.includes(key)){
              state.studentDetails = true;      
            }
            if(parentsDetails.includes(key)){
              state.parentsDetails = true;      
            }
            if(previousSchoolDetails.includes(key)){
              state.previousSchoolDetails = true;      
            }
        }
      );
      setExpandedSection(state);
      };
    };
    const onSubmit = (data: any) => {
      console.log('Form Submitted', data);
      console.log(dirtyFields);
    };
    const handleChange = (event: React.ChangeEvent<{}>, isExpanded: boolean,section: string) => {
      setExpandedSection(prev => ({
        ...prev,
        [section]: isExpanded,
      }));
    };
    const fetchOptions = async (search: string) => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?title=${search}`);
        const data = await response.json();
        return data.map((item: any) => ({
            id: item.id,
            name: item.title,
        }));
    };
    const customTabs = [
      { name: "details", label: "Details", component: <Details methods={methods} control={control} errors={errors} expandedSection={expandedSection} handleChange={handleChange} sectionsState={sectionsState} fetchOptions={fetchOptions} /> },
      { name: "activity", label: "Activity", component: <Activity /> },
    ];


    const handleButtonClick = () => {
      fileInputRef.current?.click();
    };
  
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!filesDataRef.current){
        filesDataRef.current = new FormData();
      }
      const files = e.target.files;
      if (!files || files.length === 0) return;
      const newFiles = Array.from(files);
      console.log(files.length)
      newFiles.forEach((file) => {
        filesDataRef.current?.append('files', file);
      });
      setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
      for (const [key, value] of filesDataRef.current.entries()) {
        console.log(key, value);
      }
      console.log(uploadedFiles)
  
    };
  
    const deleteAttachment = async (file: File) => {
      try {
        const newFileList = uploadedFiles.filter(f => f.name !== file.name);
        const newFormData = new FormData();
        newFileList.forEach(file => {
          newFormData.append('files', file);
        });
  
        setUploadedFiles(newFileList);
        filesDataRef.current = newFormData
      } catch (error) {
        console.error('Delete error:', error);
      }
    };
    
        return (
          <div className={styles.container}>
        <div className={styles.admissionRequestContainer}>
        {/* Card header */}
        <h2 className={styles.header}>New Admission Request</h2>
        <Box sx={{ width: '100%', typography: 'body1' }} className={styles.newAdmissionRequestTabs}>
          <CustomTabsComponent customTabs={customTabs} />
        </Box>

        </div>
        <div className='self-start w-[200px] flex-1 flex flex-col justify-between gap-[1.5rem] mr-2'>
          <Button variant='contained' fullWidth onClick={handleSubmit(onSubmit,onError)}>Submit</Button>
        <div className={`h-[233px] w-[100%] bg-white flex flex-col justify-start items-center overflow-y-auto ${styles.attachmentsContainer}`}>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className={styles.hiddenInput}
                        onChange={handleFileChange}
                      />
            
                      <h1 className={styles.attachmentHeading}>
                        Attachments
                        {uploadedFiles.length !== 0 && (
                          <IconButton onClick={handleButtonClick} size="small">
                            <AddIcon className={styles.icon} />
                          </IconButton>
                        )}
                      </h1>
            
                      {uploadedFiles.length === 0 ? (
                        <div className='flex-1 flex flex-col justify-center items-center'>
                        <Button variant='outlined' onClick={handleButtonClick}><span style={{fontSize:'18px',marginRight:'6px'}}>+</span> Attachments</Button>
                        </div>
                      ) : (
                        <div
                          className={styles.fullWidthStack}
                        >
                          {uploadedFiles.map((file, idx) => (
                            <AttachmentCard
                              key={idx}
                              fileName={file.name}
                              fileSize="10"
                              thumbnailUrl="/blank"
                              onDelete={() => deleteAttachment(file)}
                            />
                          ))}
                        </div>
                      )}
        </div>
        </div>
    </div>
    );
}


const Details = ({methods,control,errors,expandedSection,handleChange,sectionsState,fetchOptions}: any) => {
    return (
        <div className={styles.tableWrapper}>
            <div className={`px-4 w-[100%]`} style={{backgroundColor:'transparent'}}>
            <FormProvider {...methods}>
            <Accordion className={`${styles.accordion} `} expanded={expandedSection.school} onChange={(event, isExpanded) => handleChange(event, isExpanded,'school')}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
          className={`${styles.accordionSummary} ${sectionsState.school ? styles.accordionCompleted : ''}`}
        >
          <Typography component="span">School</Typography>
        </AccordionSummary>
        <AccordionDetails style={{backgroundColor:'transparent',boxShadow:'none',display:'flex',flexDirection:'column',gap:'0.5rem'}}>
        <div className={`${formStyles.inputField} col-span-2`}>
            <CustomInputLabel>School</CustomInputLabel>
            <FormControl fullWidth error={!!errors.school}>
              <AsyncAutocomplete
                name="School"
                label="School"
                fetchOptions={(search: string) => fetchOptions(search)}
              />
            </FormControl>
          </div>
          <div className={`${formStyles.inputField} col-span-2`}>
            <CustomInputLabel>Board</CustomInputLabel>
            <FormControl fullWidth error={!!errors.board}>
              <AsyncAutocomplete
                name="board"
                label="Board"
                fetchOptions={(search: string) => fetchOptions(search)}
              />
            </FormControl>
          </div>
        <div className={`${formStyles.inputField} col-span-2`}>
            <CustomInputLabel>Class</CustomInputLabel>
            <FormControl fullWidth error={!!errors.class}>
              <AsyncAutocomplete
                name="class"
                label="Class"
                fetchOptions={(search: string) => fetchOptions(search)}
              />
            </FormControl>
          </div>
          <div className={`${formStyles.inputField} col-span-2`}>
            <CustomInputLabel>Branch</CustomInputLabel>
            <FormControl fullWidth error={!!errors.branch}>
              <AsyncAutocomplete
                name="branch"
                label="Branch"
                fetchOptions={(search: string) => fetchOptions(search)}
              />
            </FormControl>
          </div>
        </AccordionDetails>
            </Accordion>
            <Accordion style={{backgroundColor:'transparent',boxShadow:'none'}} className={styles.accordion} expanded={expandedSection.studentDetails} onChange={(event, isExpanded) => handleChange(event, isExpanded,'studentDetails')}>
                <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel2-content"
                id="panel2-header"
                className={`${styles.accordionSummary} ${sectionsState.studentDetails ? styles.accordionCompleted : ''}`}
                >
                <Typography component="span">Student details</Typography>
                </AccordionSummary>
                <AccordionDetails style={{backgroundColor:'transparent',boxShadow:'none',display:'flex',flexDirection:'column',gap:'0.5rem'}}>
                <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>First Name</CustomInputLabel>
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              )}
            />
          </div>
            <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Last Name</CustomInputLabel>
            <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                <CustomTextField
                    {...field}
                    fullWidth
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                />
                )}
            />
            </div>
            <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Age</CustomInputLabel>
            <Controller
                name="age"
                control={control}
                render={({ field }) => (
                <CustomTextField
                    {...field}
                    fullWidth
                    error={!!errors.lastName}
                    helperText={errors.lastName?.message}
                />
                )}
            />
            </div>
            <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Date of Birth</CustomInputLabel>
            <Controller
                name="dob"
                control={control}
                render={({ field }) => (
                <CustomDateField
                    {...field}
                    fullWidth
                    error={!!errors.dob}
                    helperText={errors.dob?.message}
                />
                )}
            />
            </div>
                </AccordionDetails>
            </Accordion>
            <Accordion style={{backgroundColor:'transparent',boxShadow:'none'}} className={styles.accordion} expanded={expandedSection.parentsDetails} onChange={(event, isExpanded) => handleChange(event, isExpanded,'parentsDetails')}>
                <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3-content"
                id="panel3-header"
                className={styles.accordionSummary}
                >
                <Typography component="span">Parent details</Typography>
                </AccordionSummary>
                <AccordionDetails style={{backgroundColor:'transparent',boxShadow:'none',display:'flex',flexDirection:'column',gap:'0.5rem'}}>
                <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Father's First Name</CustomInputLabel>
            <Controller
              name="fatherFirstName"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherFirstName}
                  helperText={errors.fatherFirstName?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Father's Last Name</CustomInputLabel>
            <Controller
              name="fatherLastName"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherLastName}
                  helperText={errors.fatherLastName?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Qualification</CustomInputLabel>
            <Controller
              name="fatherQualification"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherQualification}
                  helperText={errors.fatherQualification?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Occupation</CustomInputLabel>
            <Controller
              name="fatherOccupation"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherOccupation}
                  helperText={errors.fatherOccupation?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Email</CustomInputLabel>
            <Controller
              name="fatherEmail"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherEmail}
                  helperText={errors.fatherEmail?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Phone Number</CustomInputLabel>
            <Controller
              name="fatherPhoneNumber"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.fatherPhoneNumber}
                  helperText={errors.fatherPhoneNumber?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Mother first Name</CustomInputLabel>
            <Controller
              name="motherFirstName"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherFirstName}
                  helperText={errors.motherFirstName?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Mother last Name</CustomInputLabel>
            <Controller
              name="motherLastName"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherLastName}
                  helperText={errors.motherLastName?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Qualification</CustomInputLabel>
            <Controller
              name="motherQualification"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherQualification}
                  helperText={errors.motherQualification?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Occupation</CustomInputLabel>
            <Controller
              name="motherOccupation"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherOccupation}
                  helperText={errors.motherOccupation?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Email</CustomInputLabel>
            <Controller
              name="motherEmail"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherEmail}
                  helperText={errors.motherEmail?.message}
                />
              )}
            />
          </div>
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Phone Number</CustomInputLabel>
            <Controller
              name="motherPhoneNumber"
              control={control}
              render={({ field }) => (
                <CustomTextField    
                  {...field}
                  fullWidth
                  error={!!errors.motherPhoneNumber}
                  helperText={errors.motherPhoneNumber?.message}
                />
              )}
            />
          </div>
                   </AccordionDetails>
            </Accordion>

            {/* Previous School Section */}
            <Accordion className={styles.accordion} expanded={expandedSection.previousSchoolDetails} onChange={(event, isExpanded) => handleChange(event, isExpanded,'previousSchoolDetails')}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="previous-school-content"
                id="previous-school-header"
                className={`${styles.accordionSummary} ${sectionsState.previousSchoolDetails ? styles.accordionCompleted : ''}`}
              >
                <Typography>Previous School</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`${formStyles.inputField} col-span-2`}>
                    <CustomInputLabel>Previous School</CustomInputLabel>
                    <FormControl fullWidth error={!!errors.previousSchoolName}>
                      <AsyncAutocomplete
                        name="previousSchoolName"
                        label="Previous School"
                        fetchOptions={(search: string) => fetchOptions(search)}
                      />
                    </FormControl>
                  </div>
                  <div className={`${formStyles.inputField} col-span-2`}>
                    <CustomInputLabel>Board</CustomInputLabel>
                    <Controller
                      name="previousSchoolBoard"
                      control={control}
                      render={({ field }) => (
                        <CustomTextField
                          {...field}
                          fullWidth
                          error={!!errors.previousSchoolBoard}
                          helperText={errors.previousSchoolBoard?.message}
                        />
                      )}
                    />
                  </div>
                  <div className={`${formStyles.inputField} col-span-2`}>
                    <CustomInputLabel>Class</CustomInputLabel>
                    <Controller
                      name="previousSchoolClass"
                      control={control}
                      render={({ field }) => (
                        <CustomTextField
                          {...field}
                          fullWidth
                          error={!!errors.previousSchoolClass}
                          helperText={errors.previousSchoolClass?.message}
                        />
                      )}
                    />
                  </div>
                  <div className={`${formStyles.inputField} col-span-2`}>
                    <CustomInputLabel>Reason for Change</CustomInputLabel>
                    <Controller
                      name="previousSchoolReason"
                      control={control}
                      render={({ field }) => (
                        <CustomTextField
                          {...field}
                          fullWidth
                          error={!!errors.previousSchoolReason}
                          helperText={errors.previousSchoolReason?.message}
                        />
                      )}
                    />
                  </div>
                </div>
              </AccordionDetails>
            </Accordion>

            </FormProvider>
            </div>
        </div>
    );
}
        

const Activity = () => {
  const [open,setOpen] = useState(false);
  const [message,setMessage] = useState('');
  const [alertMessage,setAlertMessage] = useState('');
  const [severity,setSeverity] = useState< 'success' | 'error'>('success');

  const onSubmit = () => {
    setOpen(true);
    setAlertMessage('Message sent successfully');
    setSeverity('success');
  }

  const closeToast = () => {
    setOpen(false);
  }

    return (
        <div className='p-[1rem]'>
          <div className={`${formStyles.inputField} col-span-2 max-h-[500px] overflow-y-auto`}>
          <div className='mb-[1rem]'>
            <CustomInputLabel>Message</CustomInputLabel>
            <CustomTextField multiline fullWidth rows={3} onChange={(e) => setMessage(e.target.value)}/>
            <div className='justify-self-end mt-[1rem]'>
              <Button variant='outlined' onClick={onSubmit}>Send</Button>
            </div>
            </div>
            <div>
              <div className={styles.sentMessageContainer}>
                <div>
                <p className={styles.messageSender}>You</p>
                <p className={styles.messageUpdatedOn}>Updated on: <span>2025-07-09</span></p>
                </div>
                <div>
                <p className={styles.messageStatus}>Status: <span>pending</span></p>
                <p className={styles.messageComments}>Comments: <span>no comments</span></p>
                </div>
              </div>
              <div className={styles.recievedMessageContainer}>
                <div>
                <p className={styles.messageSender}>Admin</p>
                <p className={styles.messageUpdatedOn}>Updated on: <span>2025-07-09</span></p>
                </div>
                <div>
                <p className={styles.messageStatus}>Status: <span>pending</span></p>
                <p className={styles.messageComments}>Comments: <span>no comments</span></p>
                </div>
              </div>
            </div>
          </div>
                  <Snackbar
                  open={open}
                  autoHideDuration={30000}
                  onClose={closeToast}
                  anchorOrigin={{vertical:'top',horizontal:'right'}}
                  sx={{ 
                    zIndex: 1300,
                    '&.MuiSnackbar-anchorOriginTopRight, &.MuiSnackbar-anchorOriginTopCenter, &.MuiSnackbar-anchorOriginTopLeft': {
                      top:'60px'
                    }
                   }}
                >
                  <Alert key={'alert'} onClose={closeToast} severity={severity} sx={{ width: "100%" }}>
                    {alertMessage}
                  </Alert>
                </Snackbar>
        </div>
    );
}