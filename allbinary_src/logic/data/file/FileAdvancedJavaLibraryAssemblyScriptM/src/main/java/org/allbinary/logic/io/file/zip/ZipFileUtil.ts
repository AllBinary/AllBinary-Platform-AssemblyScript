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
// package org.allbinary.logic.io.file.zip
// import java.util.zip.ZipEntry
// import java.util.zip.ZipInputStream
// import java.util.zip.ZipOutputStream
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.io.AbDataOutputStream
// import org.allbinary.logic.io.AbFileInputStream
// import org.allbinary.logic.io.AbFileOutputStream
// import org.allbinary.logic.io.DataOutputStreamFactory
// import org.allbinary.logic.io.StreamUtil
// import org.allbinary.logic.io.file.AbFile
// import org.allbinary.logic.io.file.FileUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList

@global export class ZipFileUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.file.zip.ZipFileUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ZipFileUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ZipFileUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ZipFileUtil.jclinitDone = true;
        ZipFileUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ZipFileUtil | null = null;
    static get instance(): ZipFileUtil | null {
        ZipFileUtil.jclinit();
        return ZipFileUtil.jv_instance;
    }
    static set instance(value: ZipFileUtil | null) {
        ZipFileUtil.jclinit();
        ZipFileUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ZipFileUtil.jv_instance = new ZipFileUtil().jinit_ZipFileUtil_0();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;

    jfields_ZipFileUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    }

    jinit_ZipFileUtil_0(): ZipFileUtil {
        super.jinit_JObject_0();
        this.jfields_ZipFileUtil();
        return this;
    }
    

    static getInstance(): ZipFileUtil | null {
        return ZipFileUtil.instance;
    }
    

    create(outFilename: string | null, fileBasicArrayList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let zipFile: AbFile | null = AbFile.createAbFile(outFilename); if (JThrowable.pending !== null) break;
            if (jnn(zipFile).exists()) { if (JThrowable.pending !== null) break;
                jnn(zipFile).delete_(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            jnn(zipFile).createNewFile(); if (JThrowable.pending !== null) break;
            let outputStream: ZipOutputStream | null = new ZipOutputStream().jinit_ZipOutputStream_1(AbFileOutputStream.createFromAbFile(zipFile)); if (JThrowable.pending !== null) break;
            let streamUtil: StreamUtil | null = StreamUtil.getInstance(); if (JThrowable.pending !== null) break;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            let byteArray: StaticArray<i8> | null = new StaticArray<i8>(16384);
            let fileInputStream: AbFileInputStream | null = null;
            let size: i32 = jnn(fileBasicArrayList).size(); if (JThrowable.pending !== null) break;
            let current: i32 = 0;
            for (let i: i32 = 0; i < size; i++) {
                let file: AbFile | null = changetype<AbFile | null>(jnn(fileBasicArrayList).get(i)); if (JThrowable.pending !== null) break;
                if (jnn(file).isDirectory()) { if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break; if (jnn(file).isFile()) { if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(stringBuffer).length(); if (JThrowable.pending !== null) break; jnn(stringBuffer).delete_(0, jarg1); } if (JThrowable.pending !== null) break;
                    jnn(stringBuffer).appendint(current); if (JThrowable.pending !== null) break;
                    jnn(stringBuffer).append(" Creating Zip File Entry: "); if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(file).getPath(); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                    { const jarg1 = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, "create()"); } if (JThrowable.pending !== null) break;
                    do {
                        { const jt = AbFileInputStream.createFromAbFile(file); if (JThrowable.pending !== null) break; fileInputStream = jt; }; if (JThrowable.pending !== null) break;
                        { const jarg1 = new ZipEntry().jinit_ZipEntry_1(jnn(file).getPath()); if (JThrowable.pending !== null) break; jnn(outputStream).putNextEntry(jarg1); } if (JThrowable.pending !== null) break;
                        jnn(streamUtil).get(fileInputStream, outputStream, byteArray); if (JThrowable.pending !== null) break;
                        jnn(outputStream).closeEntry(); if (JThrowable.pending !== null) break;
                        jnn(streamUtil).close(fileInputStream); if (JThrowable.pending !== null) break;
                    } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                        let e: JException | null = changetype<JException | null>(JThrowable.take());
                        { const jarg1 = jstr("Skipping File (Probably Local): ") + jstr(jnn(file).getPath()); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, "create()"); } if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } } if (JThrowable.pending !== null) break;
                current++;
            } if (JThrowable.pending !== null) break;
            jnn(streamUtil).close(outputStream); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "create", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    unzip(path: string | null, zipFile: AbFile | null, fileName: string | null): void {
        if (JThrowable.pending !== null) return;
        let buffer: StaticArray<i8> | null = new StaticArray<i8>(16384);
        let inputStream: ZipInputStream | null = null;
        { do {
            { const jt = new ZipInputStream().jinit_ZipInputStream_1(AbFileInputStream.createFromAbFile(zipFile)); if (JThrowable.pending !== null) break; inputStream = jt; }; if (JThrowable.pending !== null) break;
            let zipEntry: ZipEntry | null = null;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            let fileUtil: FileUtil | null = FileUtil.getInstance(); if (JThrowable.pending !== null) break;
            while ((((zipEntry = inputStream!.getNextEntry())) != null) && JThrowable.pending === null) {
                let entryName: string | null = zipEntry!.getName(); if (JThrowable.pending !== null) break;
                if (zipEntry!.isDirectory()) { if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    let entryFile: AbFile | null = AbFile.createAbFile(jstr(path) + jstr(entryName)); if (JThrowable.pending !== null) break;
                    stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) break;
                    stringBuffer!.append("ZipEntry Name: "); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(entryName); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(" isFile: "); if (JThrowable.pending !== null) break;
                    stringBuffer!.appendboolean(entryFile!.isFile()); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(" isDirectory: "); if (JThrowable.pending !== null) break;
                    stringBuffer!.appendboolean(entryFile!.isDirectory()); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(" getParent: "); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(entryFile!.getParent()); if (JThrowable.pending !== null) break;
                    this.logUtil!.putF(JObject.jtoString(stringBuffer), this, "unzip"); if (JThrowable.pending !== null) break;
                    let dataOutputStream: AbDataOutputStream | null = jnp<DataOutputStreamFactory | null>(DataOutputStreamFactory.getInstance()).getInstanceForAbFile(entryFile); if (JThrowable.pending !== null) break;
                    fileUtil!.write_3(inputStream, dataOutputStream, buffer); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                inputStream!.closeEntry(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false);
        { const jfin_N71294 = JThrowable.take();
            jnp<StreamUtil | null>(StreamUtil.getInstance()).close(inputStream); if (JThrowable.pending !== null) return; if (JThrowable.pending === null) JThrowable.pending = jfin_N71294;
        } if (JThrowable.pending === JThrowable.RETURN_SIGNAL) { JThrowable.pending = null; return; } if (JThrowable.pending !== null) return; }
    }
}

