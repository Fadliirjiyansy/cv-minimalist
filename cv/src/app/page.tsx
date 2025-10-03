{/* Contact Icons and Info */}
<div className="mt-4 flex flex-wrap gap-4">
  {Array.isArray(RESUME_DATA.aboutItems) && RESUME_DATA.aboutItems.length > 0 ? (
    RESUME_DATA.aboutItems.map((item, index) => (
      <a
        key={`about-item-${index}`}
        href={item?.href || '#'}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        target={item?.href?.startsWith('http') ? '_blank' : undefined}
        rel={item?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {item?.icon && <item.icon className="h-5 w-5" />}
        <span>{item?.text || ''}</span>
      </a>
    ))
  ) : null}
</div>