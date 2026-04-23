// import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
// import type { Project } from '../types';
// import { iframeScript } from '../assets/assets';
// import EditorPanel from './EditorPanel';
// import LoaderSteps from './LoaderSteps';

// interface ProjectPreviewProps {
//     project: Project;
//     isGenerating: boolean;
//     device?: 'phone' | 'tablet' | 'desktop';
//     showEditorPanel?: boolean;
// }

// export interface ProjectPreviewRef {
//     getCode: ()=> string | undefined;
// }

// const ProjectPreview = forwardRef<ProjectPreviewRef, ProjectPreviewProps>(({project, isGenerating, device = 'desktop', showEditorPanel = true}, ref) => {

//     const iframeRef = useRef<HTMLIFrameElement>(null)
//     const [selectedElement, setSelectedElement] = useState<any>(null)

//     const resolutions = {
//         phone: 'w-[412px]',
//         tablet: 'w-[768px]',
//         desktop: 'w-full'
//     }

//     useImperativeHandle(ref, ()=>({
//         getCode: ()=>{
//             const doc = iframeRef.current?.contentDocument;
//             if(!doc) return undefined;

//              // 1. Remove our selection class / attributes / outline from all elements
//              doc.querySelectorAll('.ai-selected-element,[data-ai-selected]').forEach((el)=>{
//                 el.classList.remove('ai-selected-element');
//                 el.removeAttribute('data-ai-selected');
//                 (el as HTMLElement).style.outline = '';
//              })

//              // 2. Remove injected style + script from the document
//              const previewStyle = doc.getElementById('ai-preview-style');
//              if(previewStyle) previewStyle.remove();

//              const previewScript = doc.getElementById('ai-preview-script');
//              if (previewScript) previewScript.remove()

//             // 3. Serialize clean HTML
//             const html = doc.documentElement.outerHTML;
//             return html;
//         }
//     }))

//     useEffect(()=>{
//         const handleMessage = (event: MessageEvent)=>{
//             if(event.data.type === 'ELEMENT_SELECTED'){
//                 setSelectedElement(event.data.payload);
//             }else if(event.data.type === 'CLEAR_SELECTION'){
//                 setSelectedElement(null)
//             }
//         }
//         window.addEventListener('message', handleMessage);
//         return ()=> window.removeEventListener('message', handleMessage)
//     },[])

//     const handleUpdate = (updates: any)=>{
//         if(iframeRef.current?.contentWindow){
//             iframeRef.current.contentWindow.postMessage({
//                 type: 'UPDATE_ELEMENT',
//                 payload: updates
//             }, '*')
//         }
//     }

//     const injectPreview = (html: string)=>{
//         if(!html) return '';
//         if(!showEditorPanel) return html

//         if(html.includes('</body>')){
//             return html.replace('</body>', iframeScript + '</body>')
//         }else{
//             return html + iframeScript;
//         }
//     }

//   return (
//     <div className='relative h-full bg-gray-900 flex-1 rounded-xl overflow-hidden max-sm:ml-2'>
//       {project.current_code ? (
//         <>
//         <iframe 
//         ref={iframeRef}
//         srcDoc={injectPreview(project.current_code)}
//         className={`h-full max-sm:w-full ${resolutions[device]} mx-auto transition-all`}
//         />
//         {showEditorPanel && selectedElement && (
//             <EditorPanel selectedElement={selectedElement}
//             onUpdate={handleUpdate} onClose={()=>{
//                 setSelectedElement(null);
//                 if(iframeRef.current?.contentWindow){
//                     iframeRef.current.contentWindow.postMessage({type: 'CLEAR_SELECTION_REQUEST'}, '*')
//                 }
//             }}/>
//         )}
//         </>
//       ): isGenerating && (
//         <LoaderSteps />
//       )}
//     </div>
//   )
// })

// export default ProjectPreview
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { Project } from '../types';
import { iframeScript } from '../assets/assets';
import EditorPanel from './EditorPanel';
import LoaderSteps from './LoaderSteps';

interface ProjectPreviewProps {
    project: Project;
    isGenerating: boolean;
    device?: 'phone' | 'tablet' | 'desktop';
    showEditorPanel?: boolean;
}

export interface ProjectPreviewRef {
    getCode: ()=> string | undefined;
}

const ProjectPreview = forwardRef<ProjectPreviewRef, ProjectPreviewProps>(({project, isGenerating, device = 'desktop', showEditorPanel = true}, ref) => {

    const iframeRef = useRef<HTMLIFrameElement>(null)
    const [selectedElement, setSelectedElement] = useState<any>(null)
    const [srcDoc, setSrcDoc] = useState<string>('')

    const resolutions = {
        phone: 'w-[412px]',
        tablet: 'w-[768px]',
        desktop: 'w-full'
    }

    // Only update srcDoc when project code changes (not on every render)
    useEffect(() => {
        if (project.current_code) {
            setSrcDoc(injectPreview(project.current_code))
        }
    }, [project.current_code])

    useImperativeHandle(ref, ()=>({
        getCode: ()=>{
            const doc = iframeRef.current?.contentDocument;
            if(!doc) return undefined;

             doc.querySelectorAll('.ai-selected-element,[data-ai-selected]').forEach((el)=>{
                el.classList.remove('ai-selected-element');
                el.removeAttribute('data-ai-selected');
                (el as HTMLElement).style.outline = '';
             })

             const previewStyle = doc.getElementById('ai-preview-style');
             if(previewStyle) previewStyle.remove();

             const previewScript = doc.getElementById('ai-preview-script');
             if (previewScript) previewScript.remove()

            const html = doc.documentElement.outerHTML;
            return html;
        }
    }))

    useEffect(()=>{
        const handleMessage = (event: MessageEvent)=>{
            if(event.data.type === 'ELEMENT_SELECTED'){
                setSelectedElement(event.data.payload);
            }else if(event.data.type === 'CLEAR_SELECTION'){
                setSelectedElement(null)
            }
        }
        window.addEventListener('message', handleMessage);
        return ()=> window.removeEventListener('message', handleMessage)
    },[])

    const handleUpdate = (updates: any) => {
        const win = iframeRef.current?.contentWindow
        if (!win) return

        // Send update directly to iframe DOM — do NOT touch srcDoc
        // This keeps changes live without re-rendering the iframe
        win.postMessage({ type: 'UPDATE_ELEMENT', payload: updates }, '*')

        // Sync EditorPanel fields so they reflect current values while typing
        setSelectedElement((prev: any) => {
            if (!prev) return prev
            const next = { ...prev, styles: { ...prev.styles } }
            if (updates.text !== undefined) next.text = updates.text
            if (updates.className !== undefined) next.className = updates.className
            if (updates.styles) {
                Object.keys(updates.styles).forEach(k => {
                    next.styles[k] = updates.styles[k]
                })
            }
            return next
        })
    }

    const injectPreview = (html: string)=>{
        if(!html) return '';
        if(!showEditorPanel) return html

        if(html.includes('</body>')){
            return html.replace('</body>', iframeScript + '</body>')
        }else{
            return html + iframeScript;
        }
    }

  return (
    <div className='relative h-full bg-gray-900 flex-1 rounded-xl overflow-hidden max-sm:ml-2'>
      {project.current_code ? (
        <>
        <iframe 
        ref={iframeRef}
        srcDoc={srcDoc}
        // key=project.id means iframe only reloads when switching projects
        // NOT when device changes or component re-renders — edits are preserved
        key={project.id}
        className={`h-full max-sm:w-full ${resolutions[device]} mx-auto transition-all`}
        />
        {showEditorPanel && selectedElement && (
            <EditorPanel selectedElement={selectedElement}
            onUpdate={handleUpdate} onClose={()=>{
                setSelectedElement(null);
                if(iframeRef.current?.contentWindow){
                    iframeRef.current.contentWindow.postMessage({type: 'CLEAR_SELECTION_REQUEST'}, '*')
                }
            }}/>
        )}
        </>
      ): isGenerating && (
        <LoaderSteps />
      )}
    </div>
  )
})

export default ProjectPreview