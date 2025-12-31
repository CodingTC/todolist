const events = {};

export function subscribe(eventName, handler) 
{
    (events[eventName] ??= []).push(handler);
}

export function publish(eventName, data)
{
    events[eventName]?.forEach(fn => fn(data));
}
