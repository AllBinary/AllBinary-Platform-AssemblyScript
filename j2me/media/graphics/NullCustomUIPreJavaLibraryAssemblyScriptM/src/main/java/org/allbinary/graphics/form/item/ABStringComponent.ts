// Generated Code Do Not Modify
// package org.allbinary.graphics.form.item
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory

@global export class ABStringComponent extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.ABStringComponent";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ABStringComponent.jclinitDone) return;
        const jsaved = JThrowable.take(); ABStringComponent.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ABStringComponent.jclinitDone = true;
        ABStringComponent.jclinit_NULL_STRING_COMPONENT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_STRING_COMPONENT: ABStringComponent | null = null;
    static get NULL_STRING_COMPONENT(): ABStringComponent | null {
        ABStringComponent.jclinit();
        return ABStringComponent.jv_NULL_STRING_COMPONENT;
    }
    static set NULL_STRING_COMPONENT(value: ABStringComponent | null) {
        ABStringComponent.jclinit();
        ABStringComponent.jv_NULL_STRING_COMPONENT = value;
    }
    static jclinit_NULL_STRING_COMPONENT(): void {
        ABStringComponent.jv_NULL_STRING_COMPONENT = new ABStringComponent().jinit_ABStringComponent_2(jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE);
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE;
    }
    

    jinit_ABStringComponent_2(backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): ABStringComponent {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getForegroundBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE;
    }
    

    setForegroundBasicColor(foregroundBasicColor: BasicColor | null): void {
    }
}

