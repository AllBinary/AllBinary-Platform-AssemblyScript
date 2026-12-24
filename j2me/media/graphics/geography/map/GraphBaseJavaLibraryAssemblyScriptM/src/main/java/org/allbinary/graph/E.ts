// Generated Code Do Not Modify
// package org.allbinary.graph

@global export class E extends JObject {

    jclassName(): string {
        return "org.allbinary.graph.E";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (E.jclinitDone) return;
        const jsaved = JThrowable.take(); E.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        E.jclinitDone = true;
        E.jclinit_e(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_e: E | null = null;
    static get e(): E | null {
        E.jclinit();
        return E.jv_e;
    }
    static set e(value: E | null) {
        E.jclinit();
        E.jv_e = value;
    }
    static jclinit_e(): void {
        E.jv_e = new E().jinit_E_0();
    }

    jinit_E_0(): E {
        super.jinit_JObject_0();
        return this;
    }
    

    newInstance(): E | null {
        return E.e;
    }
}

