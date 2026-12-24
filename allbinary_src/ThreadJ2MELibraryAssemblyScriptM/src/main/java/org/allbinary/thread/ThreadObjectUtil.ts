// Generated Code Do Not Modify
// package org.allbinary.thread
// import org.allbinary.TsUtil

@global export class ThreadObjectUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.thread.ThreadObjectUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ThreadObjectUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ThreadObjectUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ThreadObjectUtil.jclinitDone = true;
        ThreadObjectUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ThreadObjectUtil | null = null;
    static get instance(): ThreadObjectUtil | null {
        ThreadObjectUtil.jclinit();
        return ThreadObjectUtil.jv_instance;
    }
    static set instance(value: ThreadObjectUtil | null) {
        ThreadObjectUtil.jclinit();
        ThreadObjectUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ThreadObjectUtil.jv_instance = new ThreadObjectUtil().jinit_ThreadObjectUtil_0();
    }
    NULL_PRIORITY_RUNNABLE: PriorityRunnable | null = null;

    jfields_ThreadObjectUtil(): void {
    this.NULL_PRIORITY_RUNNABLE = new NullPriorityRunnable().jinit_NullPriorityRunnable_0();
    }

    jinit_ThreadObjectUtil_0(): ThreadObjectUtil {
        super.jinit_JObject_0();
        this.jfields_ThreadObjectUtil();
        return this;
    }
    

    static getInstance(): ThreadObjectUtil | null {
        return ThreadObjectUtil.instance;
    }
    

    notifyObject(anyType: Object | null): void {
        if (JThrowable.pending !== null) return;
        JObject.jnotify(anyType); if (JThrowable.pending !== null) return;
    }
    

    waitObject(anyType: Object | null): void {
        if (JThrowable.pending !== null) return;
        JObject.jwait(anyType); if (JThrowable.pending !== null) return;
    }
    

    waitObjectFor(anyType: Object | null, delay: i64): void {
        if (JThrowable.pending !== null) return;
        jnp<TsUtil | null>(TsUtil.getInstance()).waitFor(anyType, delay); if (JThrowable.pending !== null) return;
    }
    

    processThread(runnable: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        let thread: JThread | null = new JThread().jinit_JThread_1(runnable); if (JThrowable.pending !== null) return;
        thread!.start(); if (JThrowable.pending !== null) return;
    }
}

