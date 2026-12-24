/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// package org.allbinary.java.runtime.process.git
// import java.io.File
// import java.io.IOException
// import java.nio.charset.StandardCharsets
// import java.util.ArrayList
// import java.util.List
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.file.AbFileNativeUtil
// import org.allbinary.logic.io.file.directory.TrackedStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonStrings

//Do not use this instead just skip target, build, Application paths.
@global export class GitProcessHelper extends JObject {

    jclassName(): string {
        return "org.allbinary.java.runtime.process.git.GitProcessHelper";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GitProcessHelper.jclinitDone) return;
        const jsaved = JThrowable.take(); GitProcessHelper.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GitProcessHelper.jclinitDone = true;
        GitProcessHelper.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GitProcessHelper | null = null;
    static get instance(): GitProcessHelper | null {
        GitProcessHelper.jclinit();
        return GitProcessHelper.jv_instance;
    }
    static set instance(value: GitProcessHelper | null) {
        GitProcessHelper.jclinit();
        GitProcessHelper.jv_instance = value;
    }
    static jclinit_instance(): void {
        GitProcessHelper.jv_instance = new GitProcessHelper().jinit_GitProcessHelper_0();
    }
    trackedStrings: TrackedStrings | null = null;

    jfields_GitProcessHelper(): void {
    this.trackedStrings = TrackedStrings.getInstance();
    }
    

    static getInstance(): GitProcessHelper | null {
        return GitProcessHelper.instance;
    }
    

    jinit_GitProcessHelper_0(): GitProcessHelper {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GitProcessHelper();
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return this;
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return this;
        let THIS_IS_SLOW: string | null = "This is slow consider path exclusion instead";
        logUtil!.putF(THIS_IS_SLOW, this, commonStrings!.CONSTRUCTOR); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    trackedFiles_2(rootAsString: string | null, pathspec: string | null): JList | null {
        if (JThrowable.pending !== null) return null;
        return this.trackedFiles_3(rootAsString, pathspec, ".java");
    }
    

    trackedFiles_3(rootAsString: string | null, pathspec: string | null, suffix: string | null): JList | null {
        if (JThrowable.pending !== null) return null;
        let process: Process | null = jnp(new ProcessBuilder().jinit_ProcessBuilder_7(this.trackedStrings!.GIT_COMMAND, this.trackedStrings!.CHANGE_DIRECTORY_OPTION, rootAsString, this.trackedStrings!.LIST_FILES_COMMAND, this.trackedStrings!.SEP_BY_NULL_CHAR_INSTEAD_OF_NEW_LINE, this.trackedStrings!.PATHSPEC_SEPARATOR, pathspec)!.redirectError(ProcessBuilder.Redirect!.INHERIT)).start(); if (JThrowable.pending !== null) return null;
        let output: StaticArray<i8> | null = jnp(process!.getInputStream()).readAllBytes(); if (JThrowable.pending !== null) return null;
        let exitCode: i32 = process!.waitFor(); if (JThrowable.pending !== null) return null;
        if (exitCode != 0) {
            { JThrowable.raise(new JIllegalStateException().jinit_JIllegalStateException_1(JObject.jtoString(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("git ls-files failed for ")).append(rootAsString)).append(" with exit code ")).appendint(exitCode)))); return null; }
        } if (JThrowable.pending !== null) return null;
        let files: JList | null = new JArrayList().jinit_JArrayList_0(); if (JThrowable.pending !== null) return null;
        let start: i32 = 0;
        let relativePath: string | null = null;
        for (let index: i32 = 0; index < output!.length; index++) {
            if ((<i32>(JArrays.get(output, index))) == 0) { if (JThrowable.pending !== null) return null;
                { const jt = JString.new4(output, start, index - start, StandardCharsets.UTF_8); if (JThrowable.pending !== null) return null; relativePath = jt; }; if (JThrowable.pending !== null) return null;
                if (JString.endsWith1(relativePath, suffix)) { if (JThrowable.pending !== null) return null;
                    files!.add1(relativePath); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
                start = index + 1;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return files;
    }
    

    isTracked(file: AbFile | null): bool {
        if (JThrowable.pending !== null) return false;
        do {
            let nativeFile: JFile | null = AbFileNativeUtil.get(file); if (JThrowable.pending !== null) break;
            let parentFile: JFile | null = jnn(nativeFile).getParentFile(); if (JThrowable.pending !== null) break;
            let process: Process | null = jnn(jnn(new ProcessBuilder().jinit_ProcessBuilder_7(jnn(this.trackedStrings).GIT_COMMAND, jnn(this.trackedStrings).CHANGE_DIRECTORY_OPTION, jnn(parentFile).getPath(), jnn(this.trackedStrings).LIST_FILES_COMMAND, jnn(this.trackedStrings).ERROR_UNMATCH_OPTION, jnn(this.trackedStrings).PATHSPEC_SEPARATOR, jnn(nativeFile).getName())).redirectErrorStream(true)).start(); if (JThrowable.pending !== null) break;
            jnn(jnn(process).getInputStream()).readAllBytes(); if (JThrowable.pending !== null) break;
            { const jrv = jnn(process).waitFor() == 0; if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

