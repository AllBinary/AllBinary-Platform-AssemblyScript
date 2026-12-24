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
// package org.allbinary.logic.io.path
// import org.allbinary.logic.io.file.FilePathData
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.string.StringValidationUtil

//Used to correct user input for paths
@global export class PathUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.path.PathUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PathUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PathUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PathUtil.jclinitDone = true;
        PathUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PathUtil | null = null;
    static get instance(): PathUtil | null {
        PathUtil.jclinit();
        return PathUtil.jv_instance;
    }
    static set instance(value: PathUtil | null) {
        PathUtil.jclinit();
        PathUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        PathUtil.jv_instance = new PathUtil().jinit_PathUtil_0();
    }
    abPathData: AbPathData | null = null;
    filePathData: FilePathData | null = null;

    jfields_PathUtil(): void {
    this.abPathData = AbPathData.getInstance();
    this.filePathData = FilePathData.getInstance();
    }
    

    static getInstance(): PathUtil | null {
        return PathUtil.instance;
    }
    

    jinit_PathUtil_0(): PathUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PathUtil();
        return this;
    }
    

    getExtensionWithAbFilePath(abFilePath: AbFilePath | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.abPathData!.getExtension(JObject.jtoString(abFilePath));
    }
    

    getExtensionWithAbPath(abPath: AbPath | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.abPathData!.getExtension(JObject.jtoString(abPath));
    }
    

    getWithoutExtensionWithAbFilePath(abFilePath: AbFilePath | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.getWithoutExtension(JObject.jtoString(abFilePath));
    }
    

    getWithoutExtensionWithAbPath(abPath: AbPath | null): string | null {
        if (JThrowable.pending !== null) return null;
        return this.getWithoutExtension(JObject.jtoString(abPath));
    }
    

    getWithoutExtension(filePath: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        let indexOfFileExtensionDelmiter: i32 = this.abPathData!.getExtensionIndex(filePath); if (JThrowable.pending !== null) return null;
        let pathWithoutExtension: string | null = filePath;
        if (indexOfFileExtensionDelmiter >= 0) {
            { const jt = JString.substring2(filePath, 0, indexOfFileExtensionDelmiter); if (JThrowable.pending !== null) return null; pathWithoutExtension = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return pathWithoutExtension;
    }
    

    isValid(path: string | null): bool {
        if (JThrowable.pending !== null) return false;
        if (this.isValidStart(path)) { if (JThrowable.pending !== null) return false;
            if (this.isValidEnd(path)) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isValidStart(path: string | null): bool {
        if (JThrowable.pending !== null) return false;
        if (JString.charAt1(path, 0) == this.abPathData!.SEPARATORCHAR || JString.charAt1(path, 0) == (<u16>0x2E)) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isValidEnd(path: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let stringValidationUtil: StringValidationUtil | null = StringValidationUtil.getInstance(); if (JThrowable.pending !== null) return false;
        if (stringValidationUtil!.isEmpty(path)) { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        if (JString.charAt1(path, JString.length0(path) - 1) == this.abPathData!.SEPARATORCHAR) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    adjustStart(path: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        if (!this.isValidStart(path)) { if (JThrowable.pending !== null) return null;
            path = jstr(this.abPathData!.SEPARATOR) + jstr(path);
        } if (JThrowable.pending !== null) return null;
        return path;
    }
    

    adjustEnd(path: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        if (!this.isValidEnd(path)) { if (JThrowable.pending !== null) return null;
            path = jstr(path) + jstr(this.abPathData!.SEPARATOR);
        } if (JThrowable.pending !== null) return null;
        return path;
    }
    

    adjust(path: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        let stringValidationUtil: StringValidationUtil | null = StringValidationUtil.getInstance(); if (JThrowable.pending !== null) return null;
        if (stringValidationUtil!.isEmpty(path)) { if (JThrowable.pending !== null) return null;
            return this.abPathData!.SEPARATOR;
        } if (JThrowable.pending !== null) return null;
        if (JString.indexOf1(path, "\\") >= 0) { if (JThrowable.pending !== null) return null;
            { const jt = JString.replace2(path, (<u16>0x5C), this.abPathData!.SEPARATORCHAR); if (JThrowable.pending !== null) return null; path = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return path;
    }
    

    removeNameFromPath(path: string | null): AbPath | null {
        if (JThrowable.pending !== null) return null;
        let endIndex: i32 = JString.lastIndexOf1(path, this.abPathData!.SEPARATOR); if (JThrowable.pending !== null) return null;
        if (endIndex < 0) {
            { const jt = JString.lastIndexOf1(path, this.filePathData!.SEPARATORCHAR); if (JThrowable.pending !== null) return null; endIndex = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (endIndex < 0) {
            return AbPath.createAbPath();
        } if (JThrowable.pending !== null) return null;
        if (JString.length0(path) == endIndex + 1) { if (JThrowable.pending !== null) return null;
            return this.removeNameFromPath(JString.substring2(path, 0, endIndex - 1));
        } else { if (JThrowable.pending !== null) return null;
            let pathWithoutName: string | null = JString.substring2(path, 0, endIndex); if (JThrowable.pending !== null) return null;
            return new AbPath().jinit_AbPath_2(pathWithoutName, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING);
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

