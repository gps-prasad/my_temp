'use client'
import { formatDate } from '@/app/utils/dateUtils';
import { Button, Checkbox, IconButton, InputBase, TextField, useTheme } from '@mui/material';
import { differenceInCalendarDays, eachDayOfInterval, endOfMonth, isAfter, isSameDay, startOfMonth, subDays } from 'date-fns';
import React, { useEffect, useRef, useState } from 'react';
import NorthIcon from '@mui/icons-material/North';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import styles from './attendanceGrid.module.css';


  const studentIds = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'];

  // Utility to get random absentees from studentIds
  const getRandomAbsentees = () => {
    const count = Math.floor(Math.random() * studentIds.length);
    const shuffled = [...studentIds].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    const absentObj: { [key: string]: boolean } = {};
    selected.forEach(id => {
      absentObj[id] = true;
    });
    return absentObj;
  };
  
  // Generate attendance list for a specific month
  const generateAttendanceList = (year: number, month: number) => {
    const start = startOfMonth(new Date(year, month - 1));
    const end = new Date();
  
    const dates = eachDayOfInterval({ start, end: subDays(end, 1) });
  
    const attendanceList = dates.map(date => ({
      date: formatDate(date, 'yyyy-MM-dd'),
      absent: getRandomAbsentees()
    }));
  
    return attendanceList;
  };

  const attendanceList = generateAttendanceList(2025,7)
  
  

const AttendanceGrid = ({stickyDays,setStickyDays}: {stickyDays: number,setStickyDays: (stickyDays: number) => void}) => {
    const data = [
        { id: "s1", name: "Alice Johnson", rollNumber: "R001", percentage: 86 },
        { id: "s2", name: "Bob Smith", rollNumber: "R002", percentage: 58 },
        { id: "s3", name: "Charlie Brown", rollNumber: "R003", percentage: 69 },
        { id: "s4", name: "Diana Prince", rollNumber: "R004", percentage: 92 },
        { id: "s5", name: "Ethan Hunt", rollNumber: "R005", percentage: 63 },
        { id: "s6", name: "Fiona Gallagher", rollNumber: "R006", percentage: 77 },
        { id: "s7", name: "George Bailey", rollNumber: "R007", percentage: 54 },
        { id: "s8", name: "Hannah Montana", rollNumber: "R008", percentage: 99 },
        { id: "s9", name: "Ian Fleming", rollNumber: "R009", percentage: 72 },
        { id: "s10", name: "Jenny Sparks", rollNumber: "R010", percentage: 81 },
        { id: "s11", name: "Kyle Reese", rollNumber: "R011", percentage: 60 },
        { id: "s12", name: "Laura Palmer", rollNumber: "R012", percentage: 67 },
        { id: "s13", name: "Michael Scott", rollNumber: "R013", percentage: 71 },
        { id: "s14", name: "Nina Dobrev", rollNumber: "R014", percentage: 90 },
        { id: "s15", name: "Oscar Isaac", rollNumber: "R015", percentage: 84 },
        { id: "s16", name: "Pam Beesly", rollNumber: "R016", percentage: 49 },
        { id: "s17", name: "Quentin Blake", rollNumber: "R017", percentage: 93 },
        { id: "s18", name: "Rachel Green", rollNumber: "R018", percentage: 73 },
        { id: "s19", name: "Steve Rogers", rollNumber: "R019", percentage: 65 },
        { id: "s20", name: "Tina Fey", rollNumber: "R020", percentage: 76 },
        { id: "s21", name: "Uma Thurman", rollNumber: "R021", percentage: 61 },
        { id: "s22", name: "Victor Stone", rollNumber: "R022", percentage: 70 },
        { id: "s23", name: "Wanda Maximoff", rollNumber: "R023", percentage: 97 },
        { id: "s24", name: "Xander Cage", rollNumber: "R024", percentage: 82 },
        { id: "s25", name: "Yasmin Khan", rollNumber: "R025", percentage: 75 },
        { id: "s26", name: "Zack Taylor", rollNumber: "R026", percentage: 85 },
        { id: "s27", name: "Aaron Paul", rollNumber: "R027", percentage: 43 },
        { id: "s28", name: "Becky Lynch", rollNumber: "R028", percentage: 90 },
        { id: "s29", name: "Carl Grimes", rollNumber: "R029", percentage: 48 },
        { id: "s30", name: "Dana Scully", rollNumber: "R030", percentage: 87 },
        { id: "s31", name: "Edward Elric", rollNumber: "R031", percentage: 94 },
        { id: "s32", name: "Felicia Hardy", rollNumber: "R032", percentage: 66 },
        { id: "s33", name: "Gordon Freeman", rollNumber: "R033", percentage: 55 },
        { id: "s34", name: "Harvey Specter", rollNumber: "R034", percentage: 88 },
        { id: "s35", name: "Ivy Valentine", rollNumber: "R035", percentage: 68 },
        { id: "s36", name: "Jack Sparrow", rollNumber: "R036", percentage: 91 },
        { id: "s37", name: "Kara Zor-El", rollNumber: "R037", percentage: 64 },
        { id: "s38", name: "Leonardo DaVinci", rollNumber: "R038", percentage: 98 },
        { id: "s39", name: "Mia Wallace", rollNumber: "R039", percentage: 74 },
        { id: "s40", name: "Nathan Drake", rollNumber: "R040", percentage: 80 },
        { id: "s41", name: "Olivia Pope", rollNumber: "R041", percentage: 62 },
        { id: "s42", name: "Peter Parker", rollNumber: "R042", percentage: 100 },
        { id: "s43", name: "Queen Latifah", rollNumber: "R043", percentage: 44 },
        { id: "s44", name: "Ron Weasley", rollNumber: "R044", percentage: 79 },
        { id: "s45", name: "Sansa Stark", rollNumber: "R045", percentage: 46 },
        { id: "s46", name: "Tony Stark", rollNumber: "R046", percentage: 59 },
        { id: "s47", name: "Ulysses Grant", rollNumber: "R047", percentage: 78 },
        { id: "s48", name: "Vin Diesel", rollNumber: "R048", percentage: 95 },
        { id: "s49", name: "Wade Wilson", rollNumber: "R049", percentage: 51 },
        { id: "s50", name: "Xenia Onatopp", rollNumber: "R050", percentage: 47 }
      ];
      
    const [dates,setDates] = useState<string[]>([]);
    const theme = useTheme();
    const [sortDirectionInc,setSortDirectionInc] = useState({name:true,percentage:true});
    const todayDate = new Date();
    const [absentList,setAbsentList] = useState<{date:string,absent:{[key:string]:boolean}}>({date:formatDate(todayDate),absent:{}});
    const students = useRef<{id:string,name:string,rollNumber:string,percentage:number}[]>(data);
    const [filteredStudents,setFilteredStudents] = useState<{id:string,name:string,rollNumber:string,percentage:number}[]>(data);
    const [showSearchInput,setShowSearchInput] = useState(true);
    const [searchText,setSearchText] = useState('');
    const searchInputRef = useRef<HTMLInputElement>(null);
    const namesContainerRef = React.useRef<HTMLDivElement>(null);
    const datesContainerRef = React.useRef<HTMLDivElement>(null);
    const totalContainerRef = React.useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLDivElement | null>(null);
    const scrollbarRef = useRef<HTMLDivElement | null>(null);
    const [thumbHeight, setThumbHeight] = useState<number>(0);
    const [allStudentsSelected,setAllStudentsSelected] = useState(false);
    const [selectedStudents,setSelectedStudents] = useState<{[key:string]:boolean}>({});

  const updateThumbHeight = () => {
    const content = datesContainerRef.current;
    const scrollbar = scrollbarRef.current;
    if (!content || !scrollbar) return;

    const ratio = content.clientHeight / content.scrollHeight;
    const newHeight = Math.max(ratio * scrollbar.clientHeight, 24); // min height
    setThumbHeight(newHeight);
  };

  const syncThumbPosition = () => {
    const content = datesContainerRef.current;
    const scrollbar = scrollbarRef.current;
    const thumb = thumbRef.current;

    if (!content || !scrollbar || !thumb) return;

    const scrollRatio = content.scrollTop / (content.scrollHeight - content.clientHeight);
    const maxTop = scrollbar.clientHeight - thumb.clientHeight;
    thumb.style.top = `${scrollRatio * maxTop}px`;
  };

  const handleThumbDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const thumb = thumbRef.current;
    const scrollbar = scrollbarRef.current;
    const content = datesContainerRef.current;
    if (!thumb || !scrollbar || !content) return;

    const startY = e.clientY;
    const startTop = parseFloat(thumb.style.top || '0');

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - startY;
      const maxTop = scrollbar.clientHeight - thumb.clientHeight;
      const newTop = Math.max(0, Math.min(maxTop, startTop + deltaY));

      thumb.style.top = `${newTop}px`;
      const scrollRatio = newTop / maxTop;
      content.scrollTop = scrollRatio * (content.scrollHeight - content.clientHeight);
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  useEffect(() => {
    const content = datesContainerRef.current;
    if (!content) return;

    const handleScroll = () => syncThumbPosition();

    content.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', updateThumbHeight);

    updateThumbHeight();
    syncThumbPosition();

    return () => {
      content.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateThumbHeight);
    };
  }, []);
    

    const getAllDatesInMonth = () => {
        const date = startOfMonth(new Date());
        const startDate = startOfMonth(new Date())
        console.log(startDate)
        const dates: string[] = [];
        while (startDate.getMonth() === date.getMonth()) {
        dates.push(date.toISOString().split('T')[0]);
        date.setDate(date.getDate() + 1);
        }
        return dates;
    }

    const toggleAttendance = (studentId:string) => {
        if (studentId in absentList.absent) {
            const newAbsentList = {...absentList.absent}
            delete newAbsentList[studentId]
            setAbsentList(prev => ({...prev,absent:newAbsentList}))
        }
        else {
            const newAbsentList = {...absentList.absent}
            newAbsentList[studentId] = true
            setAbsentList(prev => ({...prev,absent:newAbsentList}))
        }
    }

    useEffect(() => {
        const date = getAllDatesInMonth()
        console.log(date)
        setDates(getAllDatesInMonth());
    },[])

    useEffect(() => {
        const element = document.getElementById('today');
        if (element) {
          element.focus();
          element.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest',
          });
        }
    },[])

    useEffect(() => {
        
    },[])

    const filterStudents = (text:string) => {
        if (text === '') {
            setFilteredStudents(students.current)
            return
        }
        const filtered = students.current.filter((student) => student.name.toLowerCase().includes(text.toLowerCase()))
        setFilteredStudents(filtered)
    }

    useEffect(()=>{
        const timer = setTimeout(() => {
            filterStudents(searchText)
        }, 500);
        return () => clearTimeout(timer);
    },[searchText])

    const sortStudentsByName = (INC:boolean) => {
        if (INC) {
            const sorted = [...filteredStudents].sort((a, b) => a.name.localeCompare(b.name))
            setFilteredStudents([...sorted])
            setSortDirectionInc({...sortDirectionInc,name:false})
        }
        else {
            const sorted = [...filteredStudents].sort((a, b) => b.name.localeCompare(a.name))
            setFilteredStudents([...sorted])
            setSortDirectionInc({...sortDirectionInc,name:true})
        }
    }

    const sortStudentsByPercentage = (INC:boolean) => {
        if (INC) {
            const sorted = [...filteredStudents].sort((a, b) => a.percentage - b.percentage)
            setFilteredStudents([...sorted])
            setSortDirectionInc({...sortDirectionInc,percentage:false})
        }
        else {
            const sorted = [...filteredStudents].sort((a, b) => b.percentage - a.percentage)
            setFilteredStudents([...sorted])
            setSortDirectionInc({...sortDirectionInc,percentage:true})
        }
    }

    const handleContainerScroll = (event: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = event.currentTarget.scrollTop;
        if (event.currentTarget === namesContainerRef.current && totalContainerRef.current && datesContainerRef.current) {
            totalContainerRef.current.scrollTop = scrollTop;
            datesContainerRef.current.scrollTop = scrollTop;
        } else if (event.currentTarget === totalContainerRef.current && namesContainerRef.current && datesContainerRef.current) {
            namesContainerRef.current.scrollTop = scrollTop;
            datesContainerRef.current.scrollTop = scrollTop;
        } else if (event.currentTarget === datesContainerRef.current && totalContainerRef.current && namesContainerRef.current) {
            totalContainerRef.current.scrollTop = scrollTop;
            namesContainerRef.current.scrollTop = scrollTop;
        }
    }



    return (
        <div className={'flex-1 flex flex-col overflow-scroll relative max-w-[100%]'} style={{scrollbarWidth:'none'}}>
            <div className='flex-1 flex overflow-scroll' style={{scrollbarWidth:'none'}}>
            <div ref={namesContainerRef} onScroll={handleContainerScroll} className='flex flex-col pr-[1px] overflow-scroll' style={{scrollbarWidth:'none',boxShadow:'5px 0px 10px 1px rgba(0,0,0,0.15)',zIndex:11}}>
                <div className='flex sticky top-0 left-0 bg-white z-[12]'>
                <div className={`min-w-[200px] max-w-[200px] pl-[8px] py-[2px] flex ${showSearchInput ? 'items-center' : 'items-start'}`} style={{backgroundColor:'white',fontWeight:'bold'}}>
                {showSearchInput ? <InputBase style={{marginRight:'8px',border:'1px solid',borderColor:theme.palette.borderColor,borderRadius:'30px',boxShadow:'0px 0px 5px rgba(0,0,0,0.15)',padding:'0px 5px 0px 13px'}} endAdornment={<IconButton sx={{':hover':{backgroundColor:'transparent',padding:'0'}}} onClick={()=>{setShowSearchInput(false)}}><SearchIcon sx={{fontSize:'20px'}}/></IconButton>} sx={{"& .MuiInputBase-input": { padding: '0px' }}} ref={searchInputRef} placeholder="Search" value={searchText} onChange={(e)=>setSearchText(e.target.value)}/> : <>
                    <Checkbox checked={allStudentsSelected} onChange={(e)=>{setAllStudentsSelected(e.target.checked)}} sx={{marginRight:'8px',padding:'6px 0px'}}/>
                    <p style={{marginRight:'8px'}}>Name</p>
                    <IconButton style={{marginLeft:'auto'}} sx={{':hover':{backgroundColor:'transparent'}}} onClick={()=>{setShowSearchInput(true)}}><SearchIcon style={{fontSize:'20px'}}/></IconButton>
                    <IconButton sx={{':hover':{backgroundColor:'transparent'}}} className='ml-auto' onClick={()=>sortStudentsByName(sortDirectionInc.name)}><NorthIcon style={{fontSize:'18px',transform:sortDirectionInc.name ? 'rotate(0deg)' : 'rotate(180deg)'}}/></IconButton>
                </>}
                </div>
                <div
                    className="min-w-[120px] px-[4px] py-[2px] sticky top-0"
                    style={{backgroundColor:'white'}}
                    >
                    <p style={{fontSize:'16px',textAlign:'center',fontWeight:'bold'}}>{`${todayDate.toLocaleDateString('en-US', { weekday: 'short' })}`}</p>
                    <p style={{fontSize:'12px',textAlign:'center'}}>{todayDate.getDate()}</p>
                </div>
                {Array.from({length:stickyDays-1}).map((_,index)=>{
                    const date = new Date(todayDate)
                    date.setDate(todayDate.getDate() - (index+1))
                    return (
                        <div
                            className="min-w-[100px] px-[4px] py-[2px] sticky top-0 relative"
                            style={{backgroundColor:'white'}}
                            >
                            <div className='relative'>
                            <p style={{fontSize:'16px',textAlign:'center',fontWeight:'bold'}}>{`${date.toLocaleDateString('en-US', { weekday: 'short' })}`}</p>
                            <p style={{fontSize:'12px',textAlign:'center'}}>{date.getDate()}</p>
                            </div>
                            {index === stickyDays-2 && <IconButton sx={{':hover':{backgroundColor:'transparent'}}} style={{position:'absolute',right:0,top:0,paddingTop:0,paddingRight:0}} onClick={()=>setStickyDays(1)}><ClearIcon style={{fontSize:'18px'}}/></IconButton>}
                        </div>
                    )
                })}
                </div>
                <div>
                {filteredStudents.map((student,index) => {
                    const isAbsent = student.id in absentList.absent
                    return (
                    <div key={index} className='flex' style={{backgroundColor:'white'}}>
                    <div style={{backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(247,247,247,1)'}}>
                    <div className={`min-w-[200px] max-w-[200px] p-[8px]`}>
                    <Checkbox checked={selectedStudents[student.id] || allStudentsSelected} onChange={(e)=>{setSelectedStudents({...selectedStudents,[student.id]:e.target.checked})}} sx={{marginRight:'8px',padding:'6px 0px'}}/>
                        {student.name}
                    </div></div>
                    <div style={{padding:'1px',backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(247,247,247,1)'}}>
                    <div
                        onClick={() => toggleAttendance(student.id)}
                        className={`min-w-[120px] max-w-[120px] max-h-[45px] min-h-[45px] p-[8px] ${isAbsent ? styles.absentGridCell : styles.presentGridCell}`}
                        style={{borderRadius:'2px',textAlign:'center'}}
                    >
                       {isAbsent ? '❌' : ''}
                    </div>
                    </div>
                    {Array.from({length:stickyDays-1}).map((_,ind)=>{
                        const isAbsent = student.id in attendanceList[attendanceList.length-ind-1].absent
                        return (
                            <div style={{padding:'1px',backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(247,247,247,1)'}}>
                            <div
                                className={`min-w-[100px] max-w-[100px] max-h-[45px] min-h-[45px] p-[8px] ${isAbsent ? styles.absentGridCell : styles.presentGridCell}`}
                                style={{borderRadius:'2px',textAlign:'center'}}
                            >
                               {isAbsent ? '❌' : ''}
                            </div>
                            </div>
                        )
                    })}
                    </div>
                )})}
                </div>
            </div>
            <div ref={datesContainerRef} onScroll={handleContainerScroll} className="flex-1" style={{overflowX:'scroll',scrollbarWidth:'none'}}>
            <div className="flex">
                {attendanceList.map(({date,absent},index) => {
                    const isToday = isSameDay(todayDate,new Date(date))
                    if (isToday) return
                return (<div key={index} className="flex-1 flex flex-col" id={isSameDay(todayDate,new Date()) ? 'today' : ''}>
                    <div
                    className="min-w-[100px] px-[4px] py-[2px] sticky top-0 z-10"
                    style={{backgroundColor:'white'}}
                    >
                    <p style={{fontSize:'16px',textAlign:'center',fontWeight:'bold'}}>{`${(new Date(date)).toLocaleDateString('en-US', { weekday: 'short' })}`}</p>
                    <p style={{fontSize:'12px',textAlign:'center'}}>{new Date(date).getDate()}</p>
                    </div>
                    <div className='flex-1' style={{scrollbarWidth:'none'}}>
                    {filteredStudents.map((student,index) => (
                        <div key={index} className="p-[1px]" style={{backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(247,247,247,1)'}}>
                            <div
                        className={`min-w-[100px] max-w-[100px] max-h-[45px] min-h-[45px] p-[8px] ${absent[student.id] ? styles.absentGridCell : styles.presentGridCell}`}
                        style={{borderRadius:'2px',textAlign:'center'}}
                    >
                        {absent[student.id] ? '❌' : ''}
                    </div>
                    </div>
                    ))}
                    </div>
                </div>
                )})}
                {Array.from({length:differenceInCalendarDays(endOfMonth(todayDate), todayDate)}).map((_,index)=>{
                    const date = new Date(todayDate)
                    date.setDate(todayDate.getDate() + index+1)
                    return (
                        <div key={index} className="flex-1 flex flex-col" id={isSameDay(todayDate,new Date()) ? 'today' : ''}>
                    <div
                    className="min-w-[100px] px-[4px] py-[2px] sticky top-0 z-10"
                    style={{backgroundColor:'white'}}
                    >
                    <p style={{fontSize:'16px',textAlign:'center',fontWeight:'bold'}}>{`${(new Date(date)).toLocaleDateString('en-US', { weekday: 'short' })}`}</p>
                    <p style={{fontSize:'12px',textAlign:'center'}}>{new Date(date).getDate()}</p>
                    </div>
                    <div className='flex-1' style={{scrollbarWidth:'none'}}>
                    {filteredStudents.map((student,index) => (
                        <div key={index} className="p-[1px]" style={{backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(247,247,247,1)'}}>
                    <div
                        className="min-w-[100px] max-w-[100px] max-h-[45px] min-h-[45px] p-[8px]"
                        style={{backgroundColor: '#f3f4f6',borderRadius:'2px'}}
                    />
                    </div>
                    ))}
                    </div>
                </div>
                    )
                })}
            </div>
            </div>
            <div ref={totalContainerRef} onScroll={handleContainerScroll} className='flex flex-col overflow-scroll border-l-[1px]' style={{scrollbarWidth:'none',backgroundColor:'white',borderColor:theme.palette.borderColor}}>
            <div className='min-w-[120px] max-w-[120px] min-h-[46px] sticky top-0 right-0 px-[4px] py-[2px] flex justify-center'  style={{backgroundColor:'white',fontWeight:'bold'}}>
            Overall %<IconButton sx={{':hover':{backgroundColor:'transparent'}}} style={{marginLeft:'auto',fontSize:'18px',paddingTop:0}} onClick={()=>sortStudentsByPercentage(sortDirectionInc.percentage)} data-direction="asc"><NorthIcon style={{fontSize:'18px',transform:sortDirectionInc.percentage ? 'rotate(0deg)' : 'rotate(180deg)'}}/></IconButton>
            </div>
            {filteredStudents.map((student,index) => (
                <div style={{padding:'0px'}}>
                <div key={index} className='min-w-[120px] max-w-[120px] min-h-[47px] p-[8px] flex items-center justify-center'  style={{textAlign:'center',backgroundColor:selectedStudents[student.id] || allStudentsSelected ? '#7274ca33' : index%2===0 ? 'white' : 'rgb(0,0,0,0.03)'}}>
                   <span className={student.percentage < 75
                     ? styles.gradientRed : styles.gradientGreen} style={{minWidth:'12px',minHeight:'12px',display:'inline-block',marginRight:'3px',borderRadius:'2px'}}></span><span>{student.percentage}</span>
                </div></div>
            ))}
            </div>
            <div ref={scrollbarRef} className='min-w-[10px] bg-[#fcfcfc] p-[1px] relative ml-[4px]'>
                <div ref={thumbRef} className='absolute left-0 bg-[#8b8b8b] w-[100%] rounded-full cursor-pointer' style={{ height: `${thumbHeight}px`, top: `100px` }} onMouseDown={handleThumbDrag}/>
            </div>
            </div>
        </div>
    )
}

export default AttendanceGrid