create table if not exists future_letters (
  id        serial primary key,
  user_id   text not null,
  tab       text not null,
  body      text not null,
  saved_at  timestamptz not null default now(),
  send_at   timestamptz not null
);

create index if not exists future_letters_user_idx on future_letters (user_id, tab, id);
