/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.logic.io.file.directory
// import java.io.FileFilter
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.file.FileFactory
// import org.allbinary.logic.io.file.FileWrapperUtil
// import org.allbinary.logic.io.path.AbPath
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class Directory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.directory.Directory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Directory.jclinitDone) return;
        const jsaved = JThrowable.take(); Directory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Directory.jclinitDone = true;
        Directory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Directory | null = null;
    static get instance(): Directory | null {
        Directory.jclinit();
        return Directory.jv_instance;
    }
    static set instance(value: Directory | null) {
        Directory.jclinit();
        Directory.jv_instance = value;
    }
    static jclinit_instance(): void {
        Directory.jv_instance = new Directory().jinit_Directory_0();
    }
    

    static getInstance(): Directory | null {
        return Directory.instance;
    }
    

    jinit_Directory_0(): Directory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    create_1_AbPath(directoryAbPath: AbPath | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.create_1_String(directoryAbPath!.toFileSystemString());
    }
    

    remove_1_AbPath(existingDirectoryAbPath: AbPath | null): void {
        if (JThrowable.pending !== null) return;
        this.remove_1_String(existingDirectoryAbPath!.toFileSystemString()); if (JThrowable.pending !== null) return;
    }
    

    create_1_String(directory: string | null): bool {
        if (JThrowable.pending !== null) return false;
        do {
            let directoryFile: AbFile | null = jnn(FileFactory.getInstance()).getInstance1(directory); if (JThrowable.pending !== null) break;
            if (!jnn(directoryFile).isDirectory()) { if (JThrowable.pending !== null) break;
                PreLogUtil.put(jstr("Creating Directories: ") + jstr(directory), this, "create"); if (JThrowable.pending !== null) break;
                if (!jnn(directoryFile).mkdirs()) { if (JThrowable.pending !== null) break;
                    return false;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return true;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            PreLogUtil.putOE(jstr("Error Creating Directories: ") + jstr(directory), this, "create", e); if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    remove_1_String(existingDirectory: string | null): void {
        if (JThrowable.pending !== null) return;
        let existingDirectoryFile: AbFile | null = jnp<FileFactory | null>(FileFactory.getInstance()).getInstance1(existingDirectory); if (JThrowable.pending !== null) return;
        if (existingDirectoryFile!.isDirectory()) { if (JThrowable.pending !== null) return;
            if (JArrays.lenp(existingDirectoryFile!.list()) > 0) { if (JThrowable.pending !== null) return;
                { JThrowable.raise(new JException().jinit_JException_1(jstr(jstr("Did not remove category: ") + jstr(existingDirectory)) + jstr(" because files exist"))); return; }
            } else { if (JThrowable.pending !== null) return; if (existingDirectoryFile!.delete_()) { if (JThrowable.pending !== null) return;
                PreLogUtil.put(jstr("Successfully Removed: ") + jstr(existingDirectory), "Directory", "remove"); if (JThrowable.pending !== null) return;
            } } if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1(jstr("Category Directory Is Missing:") + jstr(existingDirectory))); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    search_2_FileFilterAbFile(fileFilter: FileFilter | null, file: AbFile | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.search_3_FileFilterAbFileboolean(fileFilter, file, false);
    }
    

    search_3_FileFilterAbFileboolean(fileFilter: FileFilter | null, file: AbFile | null, isRecursiveSearch: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let recursiveFileList: BasicArrayList | null = null;
        if (file!.isDirectory()) { if (JThrowable.pending !== null) return null;
            let fileArray: StaticArray<Object | null> | null = file!.listFilesFileFilter(fileFilter); if (JThrowable.pending !== null) return null;
            if (fileArray == null) {
                return fileList;
            }
            let files: StaticArray<AbFile | null> | null = FileWrapperUtil.wrapFiles(fileArray); if (JThrowable.pending !== null) return null;
            if (files == null) {
                return fileList;
            }
            let size: i32 = files!.length;
            for (let index: i32 = 0; index < size; index++) {
                fileList!.add(JArrays.get(files, index)); if (JThrowable.pending !== null) return null;
                if (isRecursiveSearch) {
                    { const jt = this.search_3_FileFilterAbFileboolean(fileFilter, JArrays.get(files, index), isRecursiveSearch); if (JThrowable.pending !== null) return null; recursiveFileList = jt; }; if (JThrowable.pending !== null) return null;
                    fileList!.addAllList(recursiveFileList); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return fileList;
    }
    

    search_1(file: AbFile | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.search_2_AbFileboolean(file, false);
    }
    

    search_2_AbFileboolean(file: AbFile | null, isRecursiveSearch: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let recursiveFileList: BasicArrayList | null = null;
        if (file!.isDirectory()) { if (JThrowable.pending !== null) return null;
            let fileArray: StaticArray<Object | null> | null = file!.listFiles(); if (JThrowable.pending !== null) return null;
            if (fileArray == null) {
                return fileList;
            }
            let files: StaticArray<AbFile | null> | null = FileWrapperUtil.wrapFiles(fileArray); if (JThrowable.pending !== null) return null;
            if (files == null) {
                return fileList;
            }
            for (let index: i32 = 0; index < files!.length; index++) {
                fileList!.add(JArrays.get(files, index)); if (JThrowable.pending !== null) return null;
                if (isRecursiveSearch) {
                    { const jt = this.search_2_AbFileboolean(JArrays.get(files, index), isRecursiveSearch); if (JThrowable.pending !== null) return null; recursiveFileList = jt; }; if (JThrowable.pending !== null) return null;
                    fileList!.addAllList(recursiveFileList); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return fileList;
    }
    

    search_2_StringAbFile(searchValue: string | null, file: AbFile | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.search_3_StringAbFileboolean(searchValue, file, false);
    }
    

    search_3_StringAbFileboolean(searchValue: string | null, file: AbFile | null, isRecursiveSearch: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let recursiveFileList: BasicArrayList | null = null;
        if (file!.isDirectory()) { if (JThrowable.pending !== null) return null;
            let fileArray: StaticArray<Object | null> | null = file!.listFiles(); if (JThrowable.pending !== null) return null;
            if (fileArray == null) {
                return fileList;
            }
            let files: StaticArray<AbFile | null> | null = FileWrapperUtil.wrapFiles(fileArray); if (JThrowable.pending !== null) return null;
            if (files == null) {
                return fileList;
            }
            for (let index: i32 = 0; index < files!.length; index++) {
                if (JString.indexOf1(jsnp(jnp(JArrays.get(files, index)).getPath()), searchValue) >= 0) { if (JThrowable.pending !== null) return null;
                    fileList!.add(JArrays.get(files, index)); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
                if (isRecursiveSearch) {
                    { const jt = this.search_3_StringAbFileboolean(searchValue, JArrays.get(files, index), isRecursiveSearch); if (JThrowable.pending !== null) return null; recursiveFileList = jt; }; if (JThrowable.pending !== null) return null;
                    fileList!.addAllList(recursiveFileList); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return fileList;
    }
    

    search_2_intAbFile(level: i32, file: AbFile | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return this.search_3_intAbFileboolean(level, file, false);
    }
    

    search_3_intAbFileboolean(level: i32, file: AbFile | null, isRecursiveSearch: bool): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let fileList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let recursiveFileList: BasicArrayList | null = null;
        if (file!.isDirectory()) { if (JThrowable.pending !== null) return null;
            let fileArray: StaticArray<Object | null> | null = file!.listFiles(); if (JThrowable.pending !== null) return null;
            if (fileArray == null) {
                return fileList;
            }
            let files: StaticArray<AbFile | null> | null = FileWrapperUtil.wrapFiles(fileArray); if (JThrowable.pending !== null) return null;
            if (files == null) {
                return fileList;
            }
            for (let index: i32 = 0; index < files!.length; index++) {
                fileList!.add(JArrays.get(files, index)); if (JThrowable.pending !== null) return null;
                if (level <= 0) {
                    return fileList;
                }
                { const jt = this.search_3_intAbFileboolean(level - 1, JArrays.get(files, index), isRecursiveSearch); if (JThrowable.pending !== null) return null; recursiveFileList = jt; }; if (JThrowable.pending !== null) return null;
                fileList!.addAllList(recursiveFileList); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return fileList;
    }
}

